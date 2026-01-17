import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { SubMuscleGroupService } from './sub-muscle-group.service';
import { CreateSubMuscleGroupDto, UpdateSubMuscleGroupDto } from '../../types/dtos/sub-muscle-group.dto';

@ApiTags('Sub Muscle Groups')
@Controller('sub-muscle-groups')
export class SubMuscleGroupController {
    constructor(private readonly subMuscleGroupService: SubMuscleGroupService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new sub muscle group' })
    @ApiResponse({ status: 201, description: 'Sub muscle group successfully created' })
    @ApiResponse({ status: 400, description: 'Invalid input data' })
    create(@Body(ValidationPipe) createSubMuscleGroupDto: CreateSubMuscleGroupDto) {
        return this.subMuscleGroupService.create(createSubMuscleGroupDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all sub muscle groups' })
    @ApiResponse({ status: 200, description: 'List of all sub muscle groups' })
    findAll() {
        return this.subMuscleGroupService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get sub muscle group by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Sub muscle group found' })
    @ApiResponse({ status: 404, description: 'Sub muscle group not found' })
    findOne(@Param('id') id: string) {
        return this.subMuscleGroupService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update sub muscle group by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Sub muscle group successfully updated' })
    @ApiResponse({ status: 404, description: 'Sub muscle group not found' })
    update(@Param('id') id: string, @Body(ValidationPipe) updateSubMuscleGroupDto: UpdateSubMuscleGroupDto) {
        return this.subMuscleGroupService.update(id, updateSubMuscleGroupDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete sub muscle group by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Sub muscle group successfully deleted' })
    @ApiResponse({ status: 404, description: 'Sub muscle group not found' })
    remove(@Param('id') id: string) {
        return this.subMuscleGroupService.remove(id);
    }
}
