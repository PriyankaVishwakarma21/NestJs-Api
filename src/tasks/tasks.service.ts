import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Task, TaskStatus } from 'src/models/task.model';
import { CreateTaskDto, UpdateTaskDto } from '../models/dto/task.dto';
import { Role } from 'src/models/user.model';

@Injectable()
export class TasksService {

    constructor(@InjectModel(Task.name) private taskModel: Model<Task>) { }

    async create(taskDto: CreateTaskDto, userId: string): Promise<Task> {
        const createTask = new this.taskModel({ ...taskDto, user: new Types.ObjectId(userId) });
        return await createTask.save();
    }

    async getTaskById(id: string) {
        return await this.taskModel.findById({ _id: id });
    }

    async getAllTasks(user: any) {
        if (user.role === Role.ADMIN) {
            return await this.taskModel.find();
        } else {
            return await this.getTaskByUser(user.id);
        }
    }

    async getAllTasksWithPagination(user: any, status: TaskStatus, page: number, limit: number) {
        if (user.role === Role.ADMIN) {
            return await this.taskModel.find({ status: status }).skip(page).limit(limit);
        } else {
            return await this.getTaskByUserWithPagination(user.id, status, page, limit);
        }
    }


    async getTaskByUser(id: string) {
        return await this.taskModel.find({ user: id });
    }

    async getTaskByUserWithPagination(id: string, status: TaskStatus, page: number, limit: number) {
        return await this.taskModel.find({ user: id, status }).skip(page).limit(limit);
    }

    async removeTask(id: string, user: any) {
        const task = await this.getTaskById(id);
        if (!task) throw new NotFoundException('Task not found');
        if (task.user.toString() !== user.id && user.role !== 'ADMIN') {
            throw new ForbiddenException('Not allowed');
        }
        return await this.taskModel.deleteOne({ _id: id });
    }

    async updateTask(id: string, dto: UpdateTaskDto, user: any) {
        const task = await this.getTaskById(id);
        if (!task) throw new NotFoundException('Task not found');
        if (task.user.toString() !== user.id && user.role !== 'ADMIN') {
            throw new ForbiddenException('Not allowed');
        }

        // if status changed to DONE, set completedAt
        if (dto.status === TaskStatus.DONE && !task.completedAt) {
            dto['completedAt'] = new Date();
        }
        // if moved away from DONE, clear completedAt
        if (task.status === TaskStatus.DONE && dto.status && dto.status !== TaskStatus.DONE) {
            dto['completedAt'] = undefined;
        }

        return await this.taskModel.findByIdAndUpdate(
            id,
            { $set: dto },
            { new: true }, // return the updated document instead of the old one
        );
    }


}
