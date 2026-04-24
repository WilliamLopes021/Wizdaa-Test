import { Entity } from '../core/Entity';
import { UniqueEntityId } from '../value-objects/UniqueEntityId';
import { TimeRequestDates } from '../value-objects/TimeRequestDates';
import type { TimeOffRequestProps } from '../interfaces/entities/TimeOffRequest.props';
import { RequestStatus } from '../interfaces/enums/RequestStatus';
import { InvalidRequestStatusException } from '../exceptions/InvalidRequestStatusException';

export class TimeOffRequest extends Entity<TimeOffRequestProps> {
  private constructor(props: TimeOffRequestProps, id?: UniqueEntityId) {
    super(props, id);
  }

  public static create(
    props: Omit<TimeOffRequestProps, 'createdAt' | 'updatedAt' | 'status'> & {
      status?: RequestStatus;
    },
    id?: UniqueEntityId,
  ): TimeOffRequest {
    return new TimeOffRequest(
      {
        ...props,
        status: props.status ?? RequestStatus.PENDING,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      id,
    );
  }

  get employeeId(): UniqueEntityId {
    return this.props.employeeId;
  }
  get dates(): TimeRequestDates {
    return this.props.dates;
  }
  get requestedDays(): number {
    return this.props.requestedDays;
  }
  get status(): RequestStatus {
    return this.props.status;
  }
  get createdAt(): Date {
    return this.props.createdAt;
  }
  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  public approve(): void {
    if (this.props.status !== RequestStatus.PENDING) {
      throw new InvalidRequestStatusException(
        'Apenas solicitações pendentes podem ser aprovadas.',
      );
    }
    this.props.status = RequestStatus.APPROVED;
    this.props.updatedAt = new Date();
  }

  public reject(): void {
    if (this.props.status !== RequestStatus.PENDING) {
      throw new InvalidRequestStatusException(
        'Apenas solicitações pendentes podem ser rejeitadas.',
      );
    }
    this.props.status = RequestStatus.REJECTED;
    this.props.updatedAt = new Date();
  }

  public markAsSyncFailed(): void {
    this.props.status = RequestStatus.HCM_SYNC_FAILED;
    this.props.updatedAt = new Date();
  }
}
