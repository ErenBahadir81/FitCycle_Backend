import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { UserWorkout } from '../../types/schemas/user-workout.schema';
import { CreateUserWorkoutDto, UpdateUserWorkoutDto } from '../../types/dtos/user-workout.dto';

@Injectable()
export class UserWorkoutService {
    constructor(
        @InjectRepository(UserWorkout)
        private readonly userWorkoutRepository: MongoRepository<UserWorkout>,
    ) { }

    async create(createUserWorkoutDto: CreateUserWorkoutDto): Promise<UserWorkout> {
        const userWorkout = this.userWorkoutRepository.create({
            ...createUserWorkoutDto,
            user_id: new ObjectId(createUserWorkoutDto.user_id),
            workout_id: new ObjectId(createUserWorkoutDto.workout_id),
            set_id: new ObjectId(createUserWorkoutDto.set_id),
            session_id: createUserWorkoutDto.session_id
                ? new ObjectId(createUserWorkoutDto.session_id)
                : undefined,
        });
        return await this.userWorkoutRepository.save(userWorkout);
    }

    async findAll(): Promise<UserWorkout[]> {
        return await this.userWorkoutRepository.find();
    }

    async findOne(id: string): Promise<UserWorkout> {
        const userWorkout = await this.userWorkoutRepository.findOne({
            where: { _id: new ObjectId(id) } as any,
        });
        if (!userWorkout) {
            throw new NotFoundException(`UserWorkout with ID ${id} not found`);
        }
        return userWorkout;
    }

    async update(id: string, updateUserWorkoutDto: UpdateUserWorkoutDto): Promise<UserWorkout> {
        const userWorkout = await this.findOne(id);
        const updateData = { ...updateUserWorkoutDto };

        if (updateUserWorkoutDto.user_id) {
            updateData.user_id = new ObjectId(updateUserWorkoutDto.user_id) as any;
        }
        if (updateUserWorkoutDto.workout_id) {
            updateData.workout_id = new ObjectId(updateUserWorkoutDto.workout_id) as any;
        }
        if (updateUserWorkoutDto.set_id) {
            updateData.set_id = new ObjectId(updateUserWorkoutDto.set_id) as any;
        }
        if (updateUserWorkoutDto.session_id) {
            updateData.session_id = new ObjectId(updateUserWorkoutDto.session_id) as any;
        }

        Object.assign(userWorkout, updateData);
        return await this.userWorkoutRepository.save(userWorkout);
    }

    async remove(id: string): Promise<void> {
        const result = await this.userWorkoutRepository.delete({
            _id: new ObjectId(id),
        } as any);
        if (result.affected === 0) {
            throw new NotFoundException(`UserWorkout with ID ${id} not found`);
        }
    }
}
