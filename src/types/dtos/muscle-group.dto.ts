import { IsString, MinLength, MaxLength } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateMuscleGroupDto {
    @IsString()
    @MinLength(2)
    @MaxLength(50)
    name: string;

    @IsString()
    @MinLength(10)
    @MaxLength(500)
    description: string;
}

export class UpdateMuscleGroupDto extends PartialType(CreateMuscleGroupDto) { }
