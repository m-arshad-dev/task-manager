import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.deto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { FilterTaskDto } from './dto/filter-tasks.dto';
@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
    constructor (private readonly tasksService: TasksService){ }


  @Post()
  create(@Req() req: any,@Param('boardId') boardId: string, @Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(req.user.userId, +boardId,createTaskDto);
  }

  @Get()
  findAll(@Req() req: any ,
   @Param('boardId') 
   boardId: string,
   @Query() filterDto: FilterTaskDto,
  ) {
    return this.tasksService.findAll(req.user.userId, +boardId , filterDto);
  }


  @Get('taskId')
  findOne(@Req() req: any, @Param('taskId') taksId: string , @Param('boardId') boardId: string) {
    return this.tasksService.findONe(req.user.userId, +taksId , +boardId);
  }

  @Patch(':taskId')
  update(@Req() req: any,@Param('boardId') boardId: string  ,@Param('tasKId') taksId: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(req.user.userId, +taksId, +boardId, updateTaskDto);
  }

  @Delete(':taskId')
  remove(@Req() req: any, @Param('boardId') boardId: string, @Param('taskId') taksId: string) {
    return this.tasksService.remove(req.user.userId, +taksId ,+boardId);
  }





}
