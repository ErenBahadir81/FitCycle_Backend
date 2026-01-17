import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Workout } from '../../types/schemas/workout.schema';
import { CreateWorkoutDto, UpdateWorkoutDto } from '../../types/dtos/workout.dto';

@Injectable()
export class WorkoutService {
    constructor(
        @InjectRepository(Workout)
        private readonly workoutRepository: MongoRepository<Workout>,
    ) { }

    async create(createWorkoutDto: CreateWorkoutDto): Promise<Workout> {
        const workout = this.workoutRepository.create({
            ...createWorkoutDto,
            muscles: createWorkoutDto.muscles.map(m => ({
                muscleId: new ObjectId(m.muscleId),
                percent: m.percent,
            })),
        });
        return await this.workoutRepository.save(workout);
    }

    async findAll(): Promise<Workout[]> {
        return await this.workoutRepository.find();
    }

    async findOne(id: string): Promise<Workout> {
        const workout = await this.workoutRepository.findOne({
            where: { _id: new ObjectId(id) } as any,
        });
        if (!workout) {
            throw new NotFoundException(`Workout with ID ${id} not found`);
        }
        return workout;
    }

    async update(id: string, updateWorkoutDto: UpdateWorkoutDto): Promise<Workout> {
        const workout = await this.findOne(id);
        const updateData = { ...updateWorkoutDto };
        if (updateWorkoutDto.muscles) {
            updateData.muscles = updateWorkoutDto.muscles.map(m => ({
                muscleId: new ObjectId(m.muscleId),
                percent: m.percent,
            })) as any;
        }
        Object.assign(workout, updateData);
        return await this.workoutRepository.save(workout);
    }

    async remove(id: string): Promise<void> {
        const result = await this.workoutRepository.delete({
            _id: new ObjectId(id),
        } as any);
        if (result.affected === 0) {
            throw new NotFoundException(`Workout with ID ${id} not found`);
        }
    }
}
