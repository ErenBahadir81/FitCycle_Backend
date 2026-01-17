import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserWorkoutService } from './user-workout.service';
import { UserWorkoutController } from './user-workout.controller';
import { UserWorkout } from '../../types/schemas/user-workout.schema';

@Module({
    imports: [TypeOrmModule.forFeature([UserWorkout])],
    controllers: [UserWorkoutController],
    providers: [UserWorkoutService],
    exports: [UserWorkoutService],
})
export class UserWorkoutModule { }
