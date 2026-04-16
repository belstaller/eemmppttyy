import { TaskTitle } from '@/domain/value-objects/task-title';

export class Task {
  constructor(
    public readonly id: string,
    public readonly title: TaskTitle,
    public readonly createdAt: Date,
  ) {
    if (!id.trim()) {
      throw new Error('Task id is required.');
    }
  }
}
