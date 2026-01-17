import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { SessionService } from './session.service';
import { CreateSessionDto, UpdateSessionDto } from '../../types/dtos/session.dto';

@ApiTags('Sessions')
@Controller('sessions')
export class SessionController {
    constructor(private readonly sessionService: SessionService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new workout session' })
    @ApiResponse({ status: 201, description: 'Session successfully created' })
    @ApiResponse({ status: 400, description: 'Invalid input data' })
    create(@Body(ValidationPipe) createSessionDto: CreateSessionDto) {
        return this.sessionService.create(createSessionDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all workout sessions' })
    @ApiResponse({ status: 200, description: 'List of all sessions' })
    findAll() {
        return this.sessionService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get session by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Session found' })
    @ApiResponse({ status: 404, description: 'Session not found' })
    findOne(@Param('id') id: string) {
        return this.sessionService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update session by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Session successfully updated' })
    @ApiResponse({ status: 404, description: 'Session not found' })
    update(@Param('id') id: string, @Body(ValidationPipe) updateSessionDto: UpdateSessionDto) {
        return this.sessionService.update(id, updateSessionDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete session by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Session successfully deleted' })
    @ApiResponse({ status: 404, description: 'Session not found' })
    remove(@Param('id') id: string) {
        return this.sessionService.remove(id);
    }
}
