import { IsString, IsNumber, IsArray, ValidateNested, IsMongoId, Min, Max, MinLength, MaxLength } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, PartialType } from '@nestjs/swagger';

export class WorkoutMuscleDto {
    @ApiProperty({ description: 'MongoDB ObjectId of the muscle', example: '507f1f77bcf86cd799439011' })
    @IsMongoId()
    muscleId: string;

    @ApiProperty({ description: 'Percentage of workout targeting this muscle', example: 60, minimum: 0, maximum: 100 })
    @IsNumber()
    @Min(0)
    @Max(100)
    percent: number;
}

export class CreateWorkoutDto {
    @ApiProperty({ description: 'Workout program name', example: 'Push Day A', minLength: 3, maxLength: 100 })
    @IsString()
    @MinLength(3)
    @MaxLength(100)
    name: string;

    @ApiProperty({ description: 'Target average RIR (Reps In Reserve)', example: 2, minimum: 0, maximum: 10 })
    @IsNumber()
    @Min(0)
    @Max(10)
    target_rir_avg: number;

    @ApiProperty({ description: 'Estimated workout duration in seconds', example: 3600, minimum: 60, maximum: 18000 })
    @IsNumber()
    @Min(60)
    @Max(18000) // Max 5 hours
    est_duration_sec: number;

    @ApiProperty({
        description: 'Array of muscles targeted with percentages',
        type: [WorkoutMuscleDto],
        example: [{ muscleId: '507f1f77bcf86cd799439011', percent: 60 }, { muscleId: '507f1f77bcf86cd799439012', percent: 40 }]
    })
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => WorkoutMuscleDto)
    muscles: WorkoutMuscleDto[];
}

export class UpdateWorkoutDto extends PartialType(CreateWorkoutDto) { }
