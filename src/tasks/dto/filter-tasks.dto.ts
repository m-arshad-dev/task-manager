import { IsOptional ,IsEnum , IsString } from "class-validator";

export class FilterTaskDto {
    @IsOptional()
    @IsEnum(['todo' , 'in-progress' , 'done'])
    status?: 'todo'| 'in-progress' | 'done';

    @IsOptional()
    @IsString() 
    search?: string;
}