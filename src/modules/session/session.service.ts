import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Session } from '../../types/schemas/session.schema';
import { CreateSessionDto, UpdateSessionDto } from '../../types/dtos/session.dto';

@Injectable()
export class SessionService {
    constructor(
        @InjectRepository(Session)
        private readonly sessionRepository: MongoRepository<Session>,
    ) { }

    async create(createSessionDto: CreateSessionDto): Promise<Session> {
        const session = this.sessionRepository.create({
            ...createSessionDto,
            user_id: new ObjectId(createSessionDto.user_id),
            workout_id: new ObjectId(createSessionDto.workout_id),
        });
        return await this.sessionRepository.save(session);
    }

    async findAll(): Promise<Session[]> {
        return await this.sessionRepository.find();
    }

    async findOne(id: string): Promise<Session> {
        const session = await this.sessionRepository.findOne({
            where: { _id: new ObjectId(id) } as any,
        });
        if (!session) {
            throw new NotFoundException(`Session with ID ${id} not found`);
        }
        return session;
    }

    async update(id: string, updateSessionDto: UpdateSessionDto): Promise<Session> {
        const session = await this.findOne(id);
        const updateData = { ...updateSessionDto };

        if (updateSessionDto.user_id) {
            updateData.user_id = new ObjectId(updateSessionDto.user_id) as any;
        }
        if (updateSessionDto.workout_id) {
            updateData.workout_id = new ObjectId(updateSessionDto.workout_id) as any;
        }

        Object.assign(session, updateData);
        return await this.sessionRepository.save(session);
    }

    async remove(id: string): Promise<void> {
        const result = await this.sessionRepository.delete({
            _id: new ObjectId(id),
        } as any);
        if (result.affected === 0) {
            throw new NotFoundException(`Session with ID ${id} not found`);
        }
    }
}
