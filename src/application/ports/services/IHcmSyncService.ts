import { TimeOffRequest } from '../../../domain/entities/time-off-request.entity';

export interface IHcmSyncService {
  syncApprovedRequest(request: TimeOffRequest): Promise<void>;
}
