/**
 * Housekeeping Cleaning Task Stats NATS Contracts
 *
 * Pattern: housekeeping.cleaning-tasks.stats
 *
 * Handler: housekeeping-service (CleaningTaskNatsController)
 * Called by: api-gateway (HousekeepingService)
 */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { NatsResponse } from '../../common';

/** Hiệu suất của một kỳ; null = chưa có dữ liệu để tính (không điền số giả) */
export class TaskPeriodStats {
  @ApiProperty() tasksCompleted: number;
  @ApiProperty() tasksAssigned: number;
  @ApiProperty({ nullable: true, type: Number, description: 'Thời lượng TB (phút)' }) averageMinutes: number | null;
  @ApiProperty({ nullable: true, type: Number, description: '% hoàn thành đúng hạn' }) onTimeRate: number | null;
}

export class TaskStatsPeriods {
  @ApiProperty({ type: TaskPeriodStats }) currentMonth: TaskPeriodStats;
  @ApiProperty({ type: TaskPeriodStats }) lastMonth: TaskPeriodStats;
  @ApiProperty({ type: TaskPeriodStats }) last3Months: TaskPeriodStats;
}

/**
 * Cleaning Task Statistics Response
 */
export class CleaningTaskStatsData {
  @ApiProperty({ description: 'Total tasks' })
  total: number;

  @ApiProperty({ description: 'Completed tasks' })
  completed: number;

  @ApiProperty({ description: 'In-progress tasks' })
  inProgress: number;

  @ApiProperty({ description: 'Pending tasks' })
  pending: number;

  @ApiProperty({ description: 'Overdue tasks' })
  overdue: number;

  @ApiProperty({ description: 'Completion rate (0-100)' })
  completionRate: number;

  @ApiProperty({ description: 'Average duration in minutes (0 = chưa có dữ liệu)' })
  averageDuration: number;

  @ApiPropertyOptional({ description: 'Việc hoàn thành HÔM NAY (múi giờ khách sạn)' })
  completedToday?: number;

  @ApiPropertyOptional({ description: 'Việc có lịch HÔM NAY, không tính huỷ' })
  scheduledToday?: number;

  @ApiPropertyOptional({ description: 'Hiệu suất theo kỳ tính từ dữ liệu thật', type: TaskStatsPeriods })
  periods?: TaskStatsPeriods;

  @ApiPropertyOptional({ description: 'BL-198: số việc theo trạng thái (gồm CANCELLED) cho chip lọc của app', type: 'object', additionalProperties: { type: 'number' } })
  byStatus?: Record<string, number>;

  @ApiPropertyOptional({ description: 'BL-198: số việc theo ưu tiên', type: 'object', additionalProperties: { type: 'number' } })
  byPriority?: Record<string, number>;

  @ApiPropertyOptional({ description: 'BL-198: số việc theo loại việc', type: 'object', additionalProperties: { type: 'number' } })
  byType?: Record<string, number>;
}

/**
 * Get Cleaning Task Stats Request
 * Pattern: housekeeping.cleaning-tasks.stats
 */
export class TaskStatsPayload {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiPropertyOptional({ description: 'Staff ID (optional, for per-staff stats)' })
  @IsOptional()
  @IsString()
  staffId?: string;
}

export type CleaningTaskStatsNatsResponse = NatsResponse<CleaningTaskStatsData>;
