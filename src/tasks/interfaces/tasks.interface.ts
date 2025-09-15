import { TaskStatus } from "src/models/task.model";

export interface Task {
    id?: string,
    title: string,
    description?: string,
    status: TaskStatus,
    user: string,
    completedAt: Date
}