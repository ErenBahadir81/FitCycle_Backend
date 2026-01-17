import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Set } from '../../types/schemas/set.schema';
import { CreateSetDto, UpdateSetDto } from '../../types/dtos/set.dto';

@Injectable()
export class SetService {
    constructor(
        @InjectRepository(Set)
        private readonly setRepository: MongoRepository<Set>,
    ) { }

    async create(createSetDto: CreateSetDto): Promise<Set> {
        const set = this.setRepository.create({
            ...createSetDto,
            workout_id: new ObjectId(createSetDto.workout_id),
        });
        return await this.setRepository.save(set);
    }

    async findAll(): Promise<Set[]> {
        return await this.setRepository.find();
    }

    async findOne(id: string): Promise<Set> {
        const set = await this.setRepository.findOne({
            where: { _id: new ObjectId(id) } as any,
        });
        if (!set) {
            throw new NotFoundException(`Set with ID ${id} not found`);
        }
        return set;
    }

    async update(id: string, updateSetDto: UpdateSetDto): Promise<Set> {
        const set = await this.findOne(id);
        const updateData = { ...updateSetDto };
        if (updateSetDto.workout_id) {
            updateData.workout_id = new ObjectId(updateSetDto.workout_id) as any;
        }
        Object.assign(set, updateData);
        return await this.setRepository.save(set);
    }

    async remove(id: string): Promise<void> {
        const result = await this.setRepository.delete({
            _id: new ObjectId(id),
        } as any);
        if (result.affected === 0) {
            throw new NotFoundException(`Set with ID ${id} not found`);
        }
    }
}
