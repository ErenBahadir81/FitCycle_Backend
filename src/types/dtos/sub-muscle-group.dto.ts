import { IsString, IsMongoId, MinLength, MaxLength } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateSubMuscleGroupDto {
    @IsMongoId()
    muscle_group_id: string;

    @IsString()
    @MinLength(2)
    @MaxLength(100)
    name: string;

    @IsString()
    @MinLength(2)
    @MaxLength(100)
    technical_name: string;

    @IsString()
    @MinLength(10)
    @MaxLength(500)
    function_description: string;
}

export class UpdateSubMuscleGroupDto extends PartialType(CreateSubMuscleGroupDto) { }
