import { Module } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { BoardsController } from './boards.controller';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [AuthModule],
  providers: [BoardsService],
  controllers: [BoardsController],
  exports: [BoardsService]
})
export class BoardsModule {}
