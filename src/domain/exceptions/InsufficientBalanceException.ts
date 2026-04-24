import { DomainException } from './DomainException';

export class InsufficientBalanceException extends DomainException {
  constructor(
    message: string = 'Saldo insuficiente para realizar a operação.',
  ) {
    super(message);
  }
}
