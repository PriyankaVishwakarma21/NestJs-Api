import { IsString, IsOptional, IsEnum } from 'class-validator';
import { TaskStatus } from '../task.model';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({ example: 'Test', description: 'Title of the task' })
  @IsString() title: string;

  @ApiProperty({ example: 'Description', description: 'Describe the task' })
  @IsOptional() @IsString() description?: string;
}

export class UpdateTaskDto {
  @ApiProperty({ example: 'Test', description: 'Title of the task' })
  @IsOptional() @IsString() title?: string;

  @ApiProperty({ example: 'Description', description: 'Describe the task' })
  @IsOptional() @IsString() description?: string;

  @ApiProperty({ example: TaskStatus.IN_PROGRESS, description: 'Status of the Task', enum: TaskStatus })
  @IsOptional() @IsEnum(TaskStatus) status?: TaskStatus;
}
