import { Injectable, NotFoundException } from '@nestjs/common';
import { Board } from './entities/board.entity';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';
import { use } from 'passport';

@Injectable()
export class BoardsService {

    private boards:Board[] = [];
    private idCounter =1;

    create(userId: number , dto: CreateBoardDto):Board{
        const board: Board = {
            id: this.idCounter++,
            name: dto.name,
            userId,
        }
        this.boards.push(board);
        return board;
    }


    findAll(userId: number): Board[]{
        return this.boards.filter(board => board.userId === userId) ;
    }

    findOne(userId: number , boardId: number): Board {
        const board = this.boards.find(
            b=> b.id === boardId && b.userId === userId
        );
        if(!board) throw new NotFoundException('Board not Found');

        return board;
    }

    update(userId: number , boardId: number , dto: UpdateBoardDto): Board {
        const board = this.findOne(userId , boardId);
        Object.assign(board , dto);
        return board;
    }

    remove(userId: number , boardId: number): void {
        const index = this.boards.findIndex(
            b=> b.id ===boardId && b.userId === userId,
        );

        if(index ===-1 ) throw new NotFoundException("Board not Found ")

        this.boards.splice(index , 1);
    }

}

