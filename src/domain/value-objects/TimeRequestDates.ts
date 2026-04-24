import { ValueObject } from '../core/ValueObject';
import type { TimeRequestDatesProps } from '../interfaces/value-objects/TimeRequestDates.props';

export class TimeRequestDates extends ValueObject<TimeRequestDatesProps> {
  private constructor(props: TimeRequestDatesProps) {
    super(props);
  }

  public static create(startDate: Date, endDate: Date): TimeRequestDates {
    if (endDate < startDate) {
      throw new Error('A data de fim não pode ser anterior à data de início.');
    }

    return new TimeRequestDates({ startDate, endDate });
  }

  get startDate(): Date {
    return this.props.startDate;
  }
  get endDate(): Date {
    return this.props.endDate;
  }

  // Implementar feriados e finais de semana para calcular os dias úteis
  public get rawDaysRequested(): number {
    const diffTime = Math.abs(
      this.endDate.getTime() - this.startDate.getTime(),
    );
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }
}
