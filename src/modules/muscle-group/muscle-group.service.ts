import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { MuscleGroup } from '../../types/schemas/muscle-group.schema';
import { CreateMuscleGroupDto, UpdateMuscleGroupDto } from '../../types/dtos/muscle-group.dto';

@Injectable()
export class MuscleGroupService {
    constructor(
        @InjectRepository(MuscleGroup)
        private readonly muscleGroupRepository: MongoRepository<MuscleGroup>,
    ) { }

    async create(createMuscleGroupDto: CreateMuscleGroupDto): Promise<MuscleGroup> {
        const muscleGroup = this.muscleGroupRepository.create(createMuscleGroupDto);
        return await this.muscleGroupRepository.save(muscleGroup);
    }

    async findAll(): Promise<MuscleGroup[]> {
        return await this.muscleGroupRepository.find();
    }

    async findOne(id: string): Promise<MuscleGroup> {
        const muscleGroup = await this.muscleGroupRepository.findOne({
            where: { _id: new ObjectId(id) } as any,
        });
        if (!muscleGroup) {
            throw new NotFoundException(`MuscleGroup with ID ${id} not found`);
        }
        return muscleGroup;
    }

    async update(id: string, updateMuscleGroupDto: UpdateMuscleGroupDto): Promise<MuscleGroup> {
        const muscleGroup = await this.findOne(id);
        Object.assign(muscleGroup, updateMuscleGroupDto);
        return await this.muscleGroupRepository.save(muscleGroup);
    }

    async remove(id: string): Promise<void> {
        const result = await this.muscleGroupRepository.delete({
            _id: new ObjectId(id),
        } as any);
        if (result.affected === 0) {
            throw new NotFoundException(`MuscleGroup with ID ${id} not found`);
        }
    }
}
