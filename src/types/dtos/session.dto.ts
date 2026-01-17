import { IsMongoId, IsOptional, IsString, IsDateString, MaxLength } from 'class-validator';
import { PartialType } from '@nestjs/mapped-types';

export class CreateSessionDto {
    @IsMongoId()
    user_id: string;

    @IsMongoId()
    workout_id: string;

    @IsDateString()
    started_at: Date;

    @IsOptional()
    @IsDateString()
    ended_at?: Date;

    @IsOptional()
    @IsString()
    @MaxLength(1000)
    notes?: string;
}

export class UpdateSessionDto extends PartialType(CreateSessionDto) { }
