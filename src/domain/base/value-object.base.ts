import { z } from 'zod';
import { randomUUID } from 'crypto';

export abstract class ValueObject<T> {
  protected readonly props: T;

  constructor(props: T) {
    this.props = Object.freeze(props);
  }

  public equals(vo?: ValueObject<T>): boolean {
    if (vo === null || vo === undefined) {
      return false;
    }

    if (vo.props === undefined) {
      return false;
    }

    return JSON.stringify(this.props) === JSON.stringify(vo.props);
  }

  public getValue(): T {
    return this.props;
  }
}

// Base schema for ID validation
export const IdSchema = z.string().uuid('Invalid ID format');

export class Id extends ValueObject<string> {
  constructor(value: string) {
    IdSchema.parse(value); // Zod validation
    super(value);
  }

  public toString(): string {
    return this.props;
  }

  static create(value?: string): Id {
    if (value) {
      return new Id(value);
    }

    return new Id(randomUUID());
  }
}
