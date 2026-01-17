import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { UserWorkoutService } from './user-workout.service';
import { CreateUserWorkoutDto, UpdateUserWorkoutDto } from '../../types/dtos/user-workout.dto';

@ApiTags('User Workouts')
@Controller('user-workouts')
export class UserWorkoutController {
    constructor(private readonly userWorkoutService: UserWorkoutService) { }

    @Post()
    @ApiOperation({ summary: 'Log a workout set performance' })
    @ApiResponse({ status: 201, description: 'Workout set successfully logged' })
    @ApiResponse({ status: 400, description: 'Invalid input data' })
    create(@Body(ValidationPipe) createUserWorkoutDto: CreateUserWorkoutDto) {
        return this.userWorkoutService.create(createUserWorkoutDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all workout logs' })
    @ApiResponse({ status: 200, description: 'List of all workout logs' })
    findAll() {
        return this.userWorkoutService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get workout log by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Workout log found' })
    @ApiResponse({ status: 404, description: 'Workout log not found' })
    findOne(@Param('id') id: string) {
        return this.userWorkoutService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update workout log by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Workout log successfully updated' })
    @ApiResponse({ status: 404, description: 'Workout log not found' })
    update(@Param('id') id: string, @Body(ValidationPipe) updateUserWorkoutDto: UpdateUserWorkoutDto) {
        return this.userWorkoutService.update(id, updateUserWorkoutDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete workout log by ID' })
    @ApiParam({ name: 'id', description: 'MongoDB ObjectId' })
    @ApiResponse({ status: 200, description: 'Workout log successfully deleted' })
    @ApiResponse({ status: 404, description: 'Workout log not found' })
    remove(@Param('id') id: string) {
        return this.userWorkoutService.remove(id);
    }
}
