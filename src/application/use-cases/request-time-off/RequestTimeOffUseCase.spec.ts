import { RequestTimeOffUseCase } from './RequestTimeOffUseCase';
import { IBalanceRepository } from '../../ports/repositories/IBalanceRepository';
import { ITimeOffRequestRepository } from '../../ports/repositories/ITimeOffRequestRepository';
import { Balance } from '../../../domain/entities/balance.entity';
import { UniqueEntityId } from '../../../domain/value-objects/UniqueEntityId';
import { BalanceDays } from '../../../domain/value-objects/BalanceDays';
import { RequestStatus } from '../../../domain/interfaces/enums/RequestStatus';
import { InsufficientBalanceException } from '../../../domain/exceptions/InsufficientBalanceException';

describe('RequestTimeOffUseCase', () => {
  let useCase: RequestTimeOffUseCase;
  let mockBalanceRepo: jest.Mocked<IBalanceRepository>;
  let mockRequestRepo: jest.Mocked<ITimeOffRequestRepository>;

  beforeEach(() => {
    mockBalanceRepo = {
      findByEmployeeId: jest.fn(),
      save: jest.fn(),
    };

    mockRequestRepo = {
      findById: jest.fn(),
      save: jest.fn(),
    };

    useCase = new RequestTimeOffUseCase(mockBalanceRepo, mockRequestRepo);
  });

  it('deve criar uma solicitação pendente e reservar os dias com sucesso', async () => {
    // Arrange
    const employeeId = 'emp-123';
    const fakeBalance = Balance.create({
      employeeId: new UniqueEntityId(employeeId),
      locationId: 'LOC-1',
      days: BalanceDays.create(10, 0),
    });
    mockBalanceRepo.findByEmployeeId.mockResolvedValue(fakeBalance);

    const startDate = new Date('2023-10-01T00:00:00Z');
    const endDate = new Date('2023-10-02T00:00:00Z'); // 2 dias

    // Act
    const request = await useCase.execute({ employeeId, startDate, endDate });

    // Assert
    expect(request).toBeDefined();
    expect(request.status).toBe(RequestStatus.PENDING);
    expect(request.requestedDays).toBe(2);
    expect(fakeBalance.days.availableDays).toBe(8); // 10 total - 2 reservados
    expect(mockBalanceRepo.save).toHaveBeenCalledWith(fakeBalance);
    expect(mockRequestRepo.save).toHaveBeenCalledWith(request);
  });

  it('deve lançar erro se o saldo for insuficiente', async () => {
    // Arrange
    const employeeId = 'emp-123';
    const fakeBalance = Balance.create({
      employeeId: new UniqueEntityId(employeeId),
      locationId: 'LOC-1',
      days: BalanceDays.create(1, 0), // Saldo de apenas 1 dia
    });
    mockBalanceRepo.findByEmployeeId.mockResolvedValue(fakeBalance);

    const startDate = new Date('2023-10-01T00:00:00Z');
    const endDate = new Date('2023-10-02T00:00:00Z'); // Requer 2 dias

    // Act & Assert
    await expect(
      useCase.execute({ employeeId, startDate, endDate }),
    ).rejects.toThrow(InsufficientBalanceException);
  });
});
