import { InMemoryTaskRepository } from '@/infrastructure/repositories/in-memory-task-repository';
import { CreateTaskUseCase } from '@/application/use-cases/create-task.use-case';

const taskRepository = new InMemoryTaskRepository();

export const container = {
  createTaskUseCase: new CreateTaskUseCase(taskRepository),
};
