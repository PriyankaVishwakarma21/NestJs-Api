import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards } from '@nestjs/common';
import { CreateTaskDto, UpdateTaskDto } from '../models/dto/task.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { GetUser } from 'src/utils/get-user.decorator';
import { TasksService } from './tasks.service';
import { TaskStatus } from 'src/models/task.model';

@Controller('tasks')
export class TasksController {

    constructor(private taskServices: TasksService) { }

    @Post()
    @UseGuards(JwtAuthGuard, RolesGuard)
    async create(@Body() task: CreateTaskDto, @GetUser() user: any) {
        try {
            const data = await this.taskServices.create(task, user.id);
            if (!data) return { statusCode: 400, message: 'Getting error while creating task' };

            return { statusCode: 201, message: 'Task Created Successfully!!', data };

        } catch (error) {
            throw error;
        }
    }

    @Get()
    @UseGuards(JwtAuthGuard, RolesGuard)
    async getTask(@GetUser() user: any, @Query('status') status?: TaskStatus,
        @Query('page', ParseIntPipe) page: string = '1',
        @Query('limit', ParseIntPipe) limit: string = '10',) {
        try {
            const offset = (Number(page) - 1) * Number(limit);
            const data = await this.taskServices.getAllTasksWithPagination(user, status as TaskStatus, offset, Number(limit));
            return { statusCode: 200, message: 'All Tasks', data };
        } catch (error) {
            throw error;
        }
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    async updateTask(@Param('id') id: string, @Body() data: UpdateTaskDto, @GetUser() user: any) {
        try {

            const updatedData = await this.taskServices.updateTask(id, data, user);

            if (updatedData) {
                return { statusCode: 200, message: 'Task Updated Successfully', updatedData };
            }

        } catch (error) {
            throw error;
        }
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard, RolesGuard)
    async removeTask(@Param('id') id: string, @GetUser() user: any) {
        try {
            const data = await this.taskServices.removeTask(id, user);
            if (data.acknowledged) {
                return { statusCode: 200, message: 'Tasks Deleted Successfully!!' }
            }
        } catch (error) {
            throw error;
        }
    }

}
