import { BalanceDays } from '../../value-objects/BalanceDays';
import { UniqueEntityId } from '../../value-objects/UniqueEntityId';

export interface BalanceProps {
  employeeId: UniqueEntityId;
  locationId: string;
  days: BalanceDays;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}
