import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { SetService } from './set.service';
import { CreateSetDto, UpdateSetDto } from '../../types/dtos/set.dto';

@ApiTags('Sets')
@Controller('sets')
export class SetController {
    constructor(private readonly setService: SetService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new exercise set template' })
    @ApiResponse({ status: 201, description: 'Set successfully created' })
    @ApiResponse({ status: 400, description: 'Invalid input data' })
    create(@Body(ValidationPipe) createSetDto: CreateSetDto) {
        return this.setService.create(createSetDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all exercise sets' })
    @ApiResponse({ status: 200, description: 'List of all sets' })
    findAll() {
        return this.setService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get set by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Set found' })
    @ApiResponse({ status: 404, description: 'Set not found' })
    findOne(@Param('id') id: string) {
        return this.setService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update set by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Set successfully updated' })
    @ApiResponse({ status: 404, description: 'Set not found' })
    update(@Param('id') id: string, @Body(ValidationPipe) updateSetDto: UpdateSetDto) {
        return this.setService.update(id, updateSetDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete set by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Set successfully deleted' })
    @ApiResponse({ status: 404, description: 'Set not found' })
    remove(@Param('id') id: string) {
        return this.setService.remove(id);
    }
}
