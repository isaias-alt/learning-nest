import { Controller, Get, HttpCode, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { GetTasksQueryDto } from './dto/get-tasks.query.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  @HttpCode(200)
  getTasks(@Query() query: GetTasksQueryDto) {
    return this.tasksService.getTasks(query);
  }
}
