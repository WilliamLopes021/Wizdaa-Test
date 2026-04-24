import type { BalanceDaysProps } from '../interfaces/value-objects/BalanceDays.props';
import { ValueObject } from '../core/ValueObject';
import { InvalidDaysException } from '../exceptions/InvalidDaysException';
import { InsufficientBalanceException } from '../exceptions/InsufficientBalanceException';

export class BalanceDays extends ValueObject<BalanceDaysProps> {
  private constructor(props: BalanceDaysProps) {
    super(props);
  }

  public static create(
    totalDays: number,
    reservedDays: number = 0,
  ): BalanceDays {
    if (totalDays < 0 || reservedDays < 0) {
      throw new InvalidDaysException('Dias não podem ser negativos.');
    }

    if (totalDays < reservedDays) {
      throw new InvalidDaysException(
        'Total de dias não pode ser menor que dias reservados.',
      );
    }

    return new BalanceDays({
      totalDays,
      reservedDays,
      availableDays: totalDays - reservedDays,
    });
  }

  get totalDays(): number {
    return this.props.totalDays;
  }
  get reservedDays(): number {
    return this.props.reservedDays;
  }
  get availableDays(): number {
    return this.props.availableDays;
  }

  public hasEnoughBalance(requestedDays: number): boolean {
    return this.availableDays >= requestedDays;
  }

  public reserve(days: number): BalanceDays {
    if (!this.hasEnoughBalance(days)) {
      throw new InsufficientBalanceException();
    }
    return BalanceDays.create(this.totalDays, this.reservedDays + days);
  }

  public refund(days: number): BalanceDays {
    const newReserved = this.reservedDays - days;
    return BalanceDays.create(
      this.totalDays,
      newReserved < 0 ? 0 : newReserved,
    );
  }

  public updateTotal(newTotal: number): BalanceDays {
    return BalanceDays.create(newTotal, this.reservedDays);
  }
}
