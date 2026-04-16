import { Task } from '@/domain/entities/task';
import { TaskRepository } from '@/domain/repositories/task-repository';
import { TaskTitle } from '@/domain/value-objects/task-title';
import { CreateTaskDto } from '@/application/dto/create-task.dto';
import { TaskResponseDto } from '@/application/dto/task-response.dto';

export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(dto: CreateTaskDto): Promise<TaskResponseDto> {
    const task = new Task(crypto.randomUUID(), new TaskTitle(dto.title), new Date());

    await this.taskRepository.save(task);

    return {
      id: task.id,
      title: task.title.toString(),
      createdAt: task.createdAt.toISOString(),
    };
  }
}
