import { Controller  ,
    Get,
    Post,
    Body,
    Patch, 
    Param,
    Delete,
    Req,
    UseGuards
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { BoardsService } from './boards.service';
import { CreateBoardDto } from './dto/create-board.dto';
import { UpdateBoardDto } from './dto/update-board.dto';

@Controller('boards')
@UseGuards(JwtAuthGuard)
export class BoardsController {
constructor (private readonly boardsService : BoardsService){}


    @Post()
    create(@Req() req: any , @Body() dto: CreateBoardDto){
        return this.boardsService.create(req.user.userId , dto);
    }

    @Get()
    findAll(@Req() req: any){
        return this.boardsService.findAll(req.user.userId);
    }

    @Get(':id')
    findOne(@Req() req: any , @Param('id') id: string){
        return this.boardsService.findOne(req.user.UserId , +id);
    }

    @Patch(':id')
    update(
        @Req() req: any,
        @Param('id') id: string,
        @Body() dto: UpdateBoardDto
    ){
        return this.boardsService.update(req.user.userId , +id , dto);
    }

    @Delete(':id')
    remove(@Req() req: any , @Param('id') id : string){
        return this.boardsService.remove(req.user.userId , +id );
    }
}
