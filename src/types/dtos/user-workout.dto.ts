import { IsNumber, IsMongoId, IsOptional, Min, Max } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateUserWorkoutDto {
    @IsMongoId()
    user_id: string;

    @IsMongoId()
    workout_id: string;

    @IsMongoId()
    set_id: string;

    @IsNumber()
    @Min(0)
    @Max(1000)
    reps: number;

    @IsNumber()
    @Min(0)
    @Max(1000)
    weight: number;

    @IsNumber()
    @Min(0)
    @Max(10)
    rir: number;

    @IsNumber()
    @Min(0)
    set_index: number;

    @IsOptional()
    @IsMongoId()
    session_id?: string;
}

export class UpdateUserWorkoutDto extends PartialType(CreateUserWorkoutDto) { }
