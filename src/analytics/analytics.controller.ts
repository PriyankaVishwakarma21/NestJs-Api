import { Controller, ForbiddenException, Get, UseGuards } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { GetUser } from 'src/utils/get-user.decorator';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';

@Controller('analytics')
export class AnalyticsController {

    constructor(private analyticsServices: AnalyticsService) { }

    @Get('/tasks')
    @UseGuards(JwtAuthGuard, RolesGuard)
    async getAnalytics(@GetUser() user: any) {
        try {
            if (user.role !== 'ADMIN') {
                throw new ForbiddenException('Not allowed');
            }
            const data = await this.analyticsServices.tasksOverview();
            return { statusCode: 200, data };
        } catch (error) {
            return error;
        }
    }

}
