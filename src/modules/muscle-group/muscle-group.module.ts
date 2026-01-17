import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MuscleGroupService } from './muscle-group.service';
import { MuscleGroupController } from './muscle-group.controller';
import { MuscleGroup } from '../../types/schemas/muscle-group.schema';

@Module({
    imports: [TypeOrmModule.forFeature([MuscleGroup])],
    controllers: [MuscleGroupController],
    providers: [MuscleGroupService],
    exports: [MuscleGroupService],
})
export class MuscleGroupModule { }
