import { IBalanceRepository } from '../../ports/repositories/IBalanceRepository';
import { ITimeOffRequestRepository } from '../../ports/repositories/ITimeOffRequestRepository';
import { TimeOffRequest } from '../../../domain/entities/time-off-request.entity';
import { TimeRequestDates } from '../../../domain/value-objects/TimeRequestDates';
import { RequestTimeOffDTO } from './RequesTimeOffDTO';
import { BalanceNotFoundException } from '../../exceptions/BalanceNotFoundException';
import { UniqueEntityId } from '../../../domain/value-objects/UniqueEntityId';

export class RequestTimeOffUseCase {
  constructor(
    private readonly balanceRepository: IBalanceRepository,
    private readonly timeOffRequestRepository: ITimeOffRequestRepository,
  ) {}

  async execute(dto: RequestTimeOffDTO): Promise<TimeOffRequest> {
    const { employeeId, startDate, endDate } = dto;

    const balance = await this.balanceRepository.findByEmployeeId(employeeId);

    if (!balance) {
      throw new BalanceNotFoundException();
    }

    const dates = TimeRequestDates.create(startDate, endDate);
    const requestedDays = dates.rawDaysRequested;

    balance.reserveDays(requestedDays);

    const timeOffRequest = TimeOffRequest.create({
      employeeId: new UniqueEntityId(employeeId),
      dates,
      requestedDays,
    });

    // Transações/UnitOfWork
    await this.balanceRepository.save(balance);
    await this.timeOffRequestRepository.save(timeOffRequest);

    return timeOffRequest;
  }
}
