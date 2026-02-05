import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';

enum TaskStatus {
  TODO = 'todo',
  DOING = 'doing',
  DONE = 'done',
}

enum TaskSortField {
  CREATED_AT = 'createdAt',
  UPDATED_AT = 'updatedAt',
  TITLE = 'title',
}

enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

export class GetTasksQueryDto {
  @IsEnum(TaskStatus)
  @IsOptional()
  status?: TaskStatus;

  @IsString()
  @IsOptional()
  tag?: string;

  @IsString()
  @IsOptional()
  q?: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page: number = 1;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  @IsOptional()
  limit: number = 10;

  @IsEnum(TaskSortField)
  @IsOptional()
  sort?: TaskSortField;

  @IsEnum(SortOrder)
  @IsOptional()
  order?: SortOrder;
}
