import { IsString , IsOptional , IsEnum } from "class-validator";

export class CreateTaskDto {
    @IsString()
    title: string;

    @IsOptional()
    @IsString()
    description? : string;

    @IsOptional()
    @IsEnum(['todo' , 'in-progress' , 'done'])
    status?: 'todo' | 'in-progress' | 'done';

    

    
}