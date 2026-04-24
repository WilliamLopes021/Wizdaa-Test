import { DomainException } from './DomainException';

export class InvalidDaysException extends DomainException {
  constructor(message: string = 'Os dias informados são inválidos.') {
    super(message);
  }
}
