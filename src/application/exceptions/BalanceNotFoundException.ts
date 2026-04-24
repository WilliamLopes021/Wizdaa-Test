import { ApplicationException } from './ApplicationException';

export class BalanceNotFoundException extends ApplicationException {
  constructor(message: string = 'Saldo não encontrado para este funcionário.') {
    super(message);
  }
}
