/**
 * Housekeeping Cleaning Task Stats NATS Contracts
 *
 * Pattern: housekeeping.cleaning-tasks.stats
 *
 * Handler: housekeeping-service (CleaningTaskNatsController)
 * Called by: api-gateway (HousekeepingService)
 */
import { NatsResponse } from '../../common';
/** Hiệu suất của một kỳ; null = chưa có dữ liệu để tính (không điền số giả) */
export declare class TaskPeriodStats {
    tasksCompleted: number;
    tasksAssigned: number;
    averageMinutes: number | null;
    onTimeRate: number | null;
}
export declare class TaskStatsPeriods {
    currentMonth: TaskPeriodStats;
    lastMonth: TaskPeriodStats;
    last3Months: TaskPeriodStats;
}
/**
 * Cleaning Task Statistics Response
 */
export declare class CleaningTaskStatsData {
    total: number;
    completed: number;
    inProgress: number;
    pending: number;
    overdue: number;
    completionRate: number;
    averageDuration: number;
    completedToday?: number;
    scheduledToday?: number;
    periods?: TaskStatsPeriods;
    byStatus?: Record<string, number>;
    byPriority?: Record<string, number>;
    byType?: Record<string, number>;
}
/**
 * Get Cleaning Task Stats Request
 * Pattern: housekeeping.cleaning-tasks.stats
 */
export declare class TaskStatsPayload {
    tenantId: string;
    hotelId: string;
    staffId?: string;
}
export type CleaningTaskStatsNatsResponse = NatsResponse<CleaningTaskStatsData>;
//# sourceMappingURL=cleaning-stats.nats.d.ts.map