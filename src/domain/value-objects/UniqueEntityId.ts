import * as crypto from 'crypto';
import { ValueObject } from '../core/ValueObject';

export interface UniqueEntityIdProps {
  value: string;
}

export class UniqueEntityId extends ValueObject<UniqueEntityIdProps> {
  constructor(id?: string) {
    super({ value: id ? id : crypto.randomUUID() });
  }

  get value(): string {
    return this.props.value;
  }

  public toString(): string {
    return String(this.props.value);
  }
}
