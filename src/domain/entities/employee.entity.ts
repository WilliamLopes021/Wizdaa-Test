import { Entity } from '../core/Entity';
import { UniqueEntityId } from '../value-objects/UniqueEntityId';
import type { EmployeeProps } from '../interfaces/entities/Employee.props';

export class Employee extends Entity<EmployeeProps> {
  private constructor(props: EmployeeProps, id?: UniqueEntityId) {
    super(props, id);
  }

  public static create(
    props: Omit<EmployeeProps, 'createdAt' | 'updatedAt'>,
    id?: UniqueEntityId,
    createdAt?: Date,
    updatedAt?: Date,
  ): Employee {
    return new Employee(
      {
        ...props,
        createdAt: createdAt ?? new Date(),
        updatedAt: updatedAt ?? new Date(),
      },
      id,
    );
  }

  get locationId(): string {
    return this.props.locationId;
  }
  get externalHcmId(): string {
    return this.props.externalHcmId;
  }
  get createdAt(): Date {
    return this.props.createdAt;
  }
  get updatedAt(): Date {
    return this.props.updatedAt;
  }
}
