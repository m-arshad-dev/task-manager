import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.deto';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {}
