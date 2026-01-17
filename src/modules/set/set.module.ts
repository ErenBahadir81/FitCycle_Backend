import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SetService } from './set.service';
import { SetController } from './set.controller';
import { Set } from '../../types/schemas/set.schema';

@Module({
    imports: [TypeOrmModule.forFeature([Set])],
    controllers: [SetController],
    providers: [SetService],
    exports: [SetService],
})
export class SetModule { }
