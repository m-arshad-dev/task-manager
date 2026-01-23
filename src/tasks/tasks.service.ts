import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto} from './dto/create-task.deto';
import { Task } from './enttities/task.entity'; 
import { UpdateTaskDto } from './dto/update-task.dto';
import { BoardsService } from 'src/boards/boards.service';


@Injectable()
export class TasksService {
constructor(private boardsService: BoardsService){}
    private tasks: Task[] = [];
    private idCounter = 1;

    private checkBoardOwnnerShip(userId: number ,boardId: number){
        const board = this.boardsService.findOne(userId , boardId);
        if(!board) throw new ForbiddenException("not Allowed on this Board");
        return board;
    }
    
    create(userId: number ,boardId: number , createTaskDto: CreateTaskDto): Task {

        this.checkBoardOwnnerShip(userId , boardId);
        const task: Task = {
            id: this.idCounter++,
            userId , 
            boardId,
            status: createTaskDto.status || 'todo',
            ...createTaskDto
        };
        this.tasks.push(task);

        return task;
    }

    findAll(userId: number ,
         boardId: number,
         filters?: {status?: string; search?: string}

    ): Task[]{
        this.checkBoardOwnnerShip(userId , boardId)
        let tasks = this.tasks.filter(task => task.userId ===userId && task.boardId === boardId  ) ;
        
        if(filters?.status){
            tasks = tasks.filter(task => task.status === filters.status);
        }
        const search = filters?.search;

        if (search) {
        tasks = tasks.filter(task =>
            task.title.toLowerCase().includes(search.toLowerCase())
        );
        }


        return tasks;
    }

    findONe(userId: number ,boardId:number, id: number ): Task {

        this.checkBoardOwnnerShip(userId , boardId);
        const task = this.tasks.find(task => task.id ===id && task.userId ===userId && task.boardId ===boardId);
        if (!task) throw new NotFoundException('Task not found');
        return task;
    }

    update (userId: number , boardId: number  , id: number , updateTaskDto: UpdateTaskDto): Task{
        const task = this.findONe(userId ,boardId, id);
        Object.assign(task , updateTaskDto);
        return task;
    }

    remove(userId: number, boardId: number , id:number): void {
        const index = this.tasks.findIndex(task => task.id === id && task.userId ===userId && task.boardId === boardId);
        if(index ===-1) throw new NotFoundException('Task not found');
        this.tasks.splice(index , 1);
    }
}
