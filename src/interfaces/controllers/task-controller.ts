import { CreateTaskUseCase } from '@/application/use-cases/create-task.use-case';

export class TaskController {
  constructor(private readonly createTaskUseCase: CreateTaskUseCase) {}

  async create(title: string) {
    return this.createTaskUseCase.execute({ title });
  }
}
