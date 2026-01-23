import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { AuthModule } from '../auth/auth.module';
import { BoardsModule } from 'src/boards/boards.module';

@Module({
  imports: [AuthModule ,BoardsModule],
  controllers: [TasksController],
  providers: [TasksService], 
})
export class TasksModule {}
