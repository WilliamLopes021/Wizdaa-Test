import { UniqueEntityId } from '../value-objects/UniqueEntityId';

export abstract class Entity<T> {
  protected readonly _id: UniqueEntityId;
  public readonly props: T;

  constructor(props: T, id?: UniqueEntityId) {
    this._id = id ? id : new UniqueEntityId();
    this.props = props;
  }

  get id(): UniqueEntityId {
    return this._id;
  }

  public equals(object?: Entity<T>): boolean {
    if (!object) return false;
    if (this === object) return true;
    if (!(object instanceof Entity)) return false;

    return this._id.equals(object._id);
  }
}
