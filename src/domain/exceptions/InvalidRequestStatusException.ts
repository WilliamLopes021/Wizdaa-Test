import { DomainException } from './DomainException';

export class InvalidRequestStatusException extends DomainException {
  constructor(
    message: string = 'O status da solicitação é inválido para esta operação.',
  ) {
    super(message);
  }
}
