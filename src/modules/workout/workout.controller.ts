import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { WorkoutService } from './workout.service';
import { CreateWorkoutDto, UpdateWorkoutDto } from '../../types/dtos/workout.dto';

@ApiTags('Workouts')
@Controller('workouts')
export class WorkoutController {
    constructor(private readonly workoutService: WorkoutService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new workout program' })
    @ApiResponse({ status: 201, description: 'Workout successfully created' })
    @ApiResponse({ status: 400, description: 'Invalid input data' })
    create(@Body(ValidationPipe) createWorkoutDto: CreateWorkoutDto) {
        return this.workoutService.create(createWorkoutDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all workout programs' })
    @ApiResponse({ status: 200, description: 'List of all workouts' })
    findAll() {
        return this.workoutService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get workout by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Workout found' })
    @ApiResponse({ status: 404, description: 'Workout not found' })
    findOne(@Param('id') id: string) {
        return this.workoutService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update workout by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Workout successfully updated' })
    @ApiResponse({ status: 404, description: 'Workout not found' })
    update(@Param('id') id: string, @Body(ValidationPipe) updateWorkoutDto: UpdateWorkoutDto) {
        return this.workoutService.update(id, updateWorkoutDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete workout by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Workout successfully deleted' })
    @ApiResponse({ status: 404, description: 'Workout not found' })
    remove(@Param('id') id: string) {
        return this.workoutService.remove(id);
    }
}
