import { Entity } from '../core/Entity';
import { UniqueEntityId } from '../value-objects/UniqueEntityId';
import { BalanceDays } from '../value-objects/BalanceDays';
import type { BalanceProps } from '../interfaces/entities/Balance.props';

export class Balance extends Entity<BalanceProps> {
  private constructor(props: BalanceProps, id?: UniqueEntityId) {
    super(props, id);
  }

  public static create(
    props: Omit<BalanceProps, 'createdAt' | 'updatedAt' | 'version'> & {
      version?: number;
    },
    id?: UniqueEntityId,
  ): Balance {
    return new Balance(
      {
        ...props,
        version: props.version ?? 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      id,
    );
  }

  get employeeId(): UniqueEntityId {
    return this.props.employeeId;
  }
  get locationId(): string {
    return this.props.locationId;
  }
  get days(): BalanceDays {
    return this.props.days;
  }
  get version(): number {
    return this.props.version;
  }
  get createdAt(): Date {
    return this.props.createdAt;
  }
  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  public reserveDays(requestedDays: number): void {
    this.props.days = this.props.days.reserve(requestedDays);
    this.props.updatedAt = new Date();
  }

  public refundReservedDays(requestedDays: number): void {
    this.props.days = this.props.days.refund(requestedDays);
    this.props.updatedAt = new Date();
  }

  public updateFromHcm(newTotal: number): void {
    this.props.days = this.props.days.updateTotal(newTotal);
    this.props.updatedAt = new Date();
  }
}
