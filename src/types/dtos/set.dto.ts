import { IsString, IsNumber, IsMongoId, Min, Max, MinLength, MaxLength } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateSetDto {
    @IsMongoId()
    workout_id: string;

    @IsString()
    @MinLength(2)
    @MaxLength(100)
    exercise_name: string;

    @IsNumber()
    @Min(0)
    order_index: number;

    @IsNumber()
    @Min(0)
    @Max(600) // Max 10 minutes rest
    rest_timer_sec: number;
}

export class UpdateSetDto extends PartialType(CreateSetDto) { }
