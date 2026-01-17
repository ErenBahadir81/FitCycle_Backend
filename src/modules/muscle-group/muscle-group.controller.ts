import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { MuscleGroupService } from './muscle-group.service';
import { CreateMuscleGroupDto, UpdateMuscleGroupDto } from '../../types/dtos/muscle-group.dto';

@ApiTags('Muscle Groups')
@Controller('muscle-groups')
export class MuscleGroupController {
    constructor(private readonly muscleGroupService: MuscleGroupService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new muscle group' })
    @ApiResponse({ status: 201, description: 'Muscle group successfully created' })
    @ApiResponse({ status: 400, description: 'Invalid input data' })
    create(@Body(ValidationPipe) createMuscleGroupDto: CreateMuscleGroupDto) {
        return this.muscleGroupService.create(createMuscleGroupDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all muscle groups' })
    @ApiResponse({ status: 200, description: 'List of all muscle groups' })
    findAll() {
        return this.muscleGroupService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get muscle group by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Muscle group found' })
    @ApiResponse({ status: 404, description: 'Muscle group not found' })
    findOne(@Param('id') id: string) {
        return this.muscleGroupService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update muscle group by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Muscle group successfully updated' })
    @ApiResponse({ status: 404, description: 'Muscle group not found' })
    update(@Param('id') id: string, @Body(ValidationPipe) updateMuscleGroupDto: UpdateMuscleGroupDto) {
        return this.muscleGroupService.update(id, updateMuscleGroupDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete muscle group by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Muscle group successfully deleted' })
    @ApiResponse({ status: 404, description: 'Muscle group not found' })
    remove(@Param('id') id: string) {
        return this.muscleGroupService.remove(id);
    }
}
