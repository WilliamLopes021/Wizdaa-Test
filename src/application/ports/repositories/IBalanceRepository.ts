import { Balance } from '../../../domain/entities/balance.entity';

export interface IBalanceRepository {
  findByEmployeeId(employeeId: string): Promise<Balance | null>;
  save(balance: Balance): Promise<void>;
}
