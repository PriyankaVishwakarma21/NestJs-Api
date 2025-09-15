import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task } from 'src/models/task.model';
import { User } from 'src/models/user.model';

@Injectable()
export class AnalyticsService {

    constructor(@InjectModel(Task.name) private taskModel: Model<Task>, @InjectModel(User.name) private userModel: Model<User>) { }

    async tasksOverview() {
        const userCollection = await this.userModel.collection.name; // get the collection name

        const [result] = await this.taskModel.aggregate([
            {
                $facet: {
                    countsByStatus: [
                        { $group: { _id: '$status', count: { $sum: 1 } } }
                    ],
                    avgCompletion: [
                        { $match: { status: 'DONE', completedAt: { $exists: true, $ne: null } } },
                        { $project: { diffMs: { $subtract: ['$completedAt', '$createdAt'] } } },
                        { $group: { _id: null, avgMs: { $avg: '$diffMs' } } },
                        // convert ms -> seconds and round to 2 decimals
                        { $project: { _id: 0, avgSeconds: { $cond: [{ $ifNull: ['$avgMs', false] }, { $round: [{ $divide: ['$avgMs', 1000] }, 2] }, null] } } }
                    ],
                    perUser: [
                        { $group: { _id: '$user', count: { $sum: 1 } } },
                        {
                            $lookup: {
                                from: userCollection,
                                localField: 'user',
                                foreignField: '_id',
                                as: 'user'
                            }
                        },
                        { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
                        { $project: { userId: '$_id', email: '$user.email', count: 1 } }
                    ]
                }
            }
        ]);

        const countsArr = (result?.countsByStatus ?? []);
        const avgObj = (result?.avgCompletion ?? [])[0] ?? null;
        const perUserArr = result?.perUser ?? [];

        // convert array of counts to object with defaults
        const countsByStatus = { TODO: 0, IN_PROGRESS: 0, DONE: 0 };
        for (const c of countsArr) {
            if (c && c._id) countsByStatus[c._id] = c.count;
        }

        const avgCompletionTimeSeconds = avgObj?.avgSeconds ?? null;

        return {
            countsByStatus,
            avgCompletionTimeSeconds,
            perUser: perUserArr.map(p => ({
                userId: p.userId,
                email: p.email ?? null,
                count: p.count,
            })),
        };
    }

}
