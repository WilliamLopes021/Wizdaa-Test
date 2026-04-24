import { TimeOffRequest } from '../../../domain/entities/time-off-request.entity';

export interface ITimeOffRequestRepository {
  findById(id: string): Promise<TimeOffRequest | null>;
  save(request: TimeOffRequest): Promise<void>;
}
