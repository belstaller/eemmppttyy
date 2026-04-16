export class TaskTitle {
  private readonly value: string;

  constructor(value: string) {
    const normalized = value.trim();

    if (normalized.length < 3) {
      throw new Error('Task title must be at least 3 characters long.');
    }

    this.value = normalized;
  }

  toString(): string {
    return this.value;
  }
}
