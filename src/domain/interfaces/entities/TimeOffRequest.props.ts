import { UniqueEntityId } from '../../value-objects/UniqueEntityId';
import { TimeRequestDates } from '../../value-objects/TimeRequestDates';
import type { RequestStatus } from '../enums/RequestStatus';

export interface TimeOffRequestProps {
  employeeId: UniqueEntityId;
  dates: TimeRequestDates;
  requestedDays: number;
  status: RequestStatus;
  createdAt: Date;
  updatedAt: Date;
}
