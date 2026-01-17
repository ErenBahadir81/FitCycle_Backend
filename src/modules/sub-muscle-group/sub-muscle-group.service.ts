import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { SubMuscleGroup } from '../../types/schemas/sub-muscle-group.schema';
import { CreateSubMuscleGroupDto, UpdateSubMuscleGroupDto } from '../../types/dtos/sub-muscle-group.dto';

@Injectable()
export class SubMuscleGroupService {
    constructor(
        @InjectRepository(SubMuscleGroup)
        private readonly subMuscleGroupRepository: MongoRepository<SubMuscleGroup>,
    ) { }

    async create(createSubMuscleGroupDto: CreateSubMuscleGroupDto): Promise<SubMuscleGroup> {
        const subMuscleGroup = this.subMuscleGroupRepository.create({
            ...createSubMuscleGroupDto,
            muscle_group_id: new ObjectId(createSubMuscleGroupDto.muscle_group_id),
        });
        return await this.subMuscleGroupRepository.save(subMuscleGroup);
    }

    async findAll(): Promise<SubMuscleGroup[]> {
        return await this.subMuscleGroupRepository.find();
    }

    async findOne(id: string): Promise<SubMuscleGroup> {
        const subMuscleGroup = await this.subMuscleGroupRepository.findOne({
            where: { _id: new ObjectId(id) } as any,
        });
        if (!subMuscleGroup) {
            throw new NotFoundException(`SubMuscleGroup with ID ${id} not found`);
        }
        return subMuscleGroup;
    }

    async update(id: string, updateSubMuscleGroupDto: UpdateSubMuscleGroupDto): Promise<SubMuscleGroup> {
        const subMuscleGroup = await this.findOne(id);
        const updateData = { ...updateSubMuscleGroupDto };
        if (updateSubMuscleGroupDto.muscle_group_id) {
            updateData.muscle_group_id = new ObjectId(updateSubMuscleGroupDto.muscle_group_id) as any;
        }
        Object.assign(subMuscleGroup, updateData);
        return await this.subMuscleGroupRepository.save(subMuscleGroup);
    }

    async remove(id: string): Promise<void> {
        const result = await this.subMuscleGroupRepository.delete({
            _id: new ObjectId(id),
        } as any);
        if (result.affected === 0) {
            throw new NotFoundException(`SubMuscleGroup with ID ${id} not found`);
        }
    }
}
