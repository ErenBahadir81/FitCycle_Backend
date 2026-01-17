import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SubMuscleGroupService } from './sub-muscle-group.service';
import { SubMuscleGroupController } from './sub-muscle-group.controller';
import { SubMuscleGroup } from '../../types/schemas/sub-muscle-group.schema';

@Module({
    imports: [TypeOrmModule.forFeature([SubMuscleGroup])],
    controllers: [SubMuscleGroupController],
    providers: [SubMuscleGroupService],
    exports: [SubMuscleGroupService],
})
export class SubMuscleGroupModule { }
