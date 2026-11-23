"use strict";
/**
 * Housekeeping Cleaning Task Stats NATS Contracts
 *
 * Pattern: housekeeping.cleaning-tasks.stats
 *
 * Handler: housekeeping-service (CleaningTaskNatsController)
 * Called by: api-gateway (HousekeepingService)
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskStatsPayload = exports.CleaningTaskStatsData = exports.TaskStatsPeriods = exports.TaskPeriodStats = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
/** Hiệu suất của một kỳ; null = chưa có dữ liệu để tính (không điền số giả) */
class TaskPeriodStats {
    tasksCompleted;
    tasksAssigned;
    averageMinutes;
    onTimeRate;
}
exports.TaskPeriodStats = TaskPeriodStats;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], TaskPeriodStats.prototype, "tasksCompleted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], TaskPeriodStats.prototype, "tasksAssigned", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: Number, description: 'Thời lượng TB (phút)' }),
    __metadata("design:type", Object)
], TaskPeriodStats.prototype, "averageMinutes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: Number, description: '% hoàn thành đúng hạn' }),
    __metadata("design:type", Object)
], TaskPeriodStats.prototype, "onTimeRate", void 0);
class TaskStatsPeriods {
    currentMonth;
    lastMonth;
    last3Months;
}
exports.TaskStatsPeriods = TaskStatsPeriods;
__decorate([
    (0, swagger_1.ApiProperty)({ type: TaskPeriodStats }),
    __metadata("design:type", TaskPeriodStats)
], TaskStatsPeriods.prototype, "currentMonth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: TaskPeriodStats }),
    __metadata("design:type", TaskPeriodStats)
], TaskStatsPeriods.prototype, "lastMonth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: TaskPeriodStats }),
    __metadata("design:type", TaskPeriodStats)
], TaskStatsPeriods.prototype, "last3Months", void 0);
/**
 * Cleaning Task Statistics Response
 */
class CleaningTaskStatsData {
    total;
    completed;
    inProgress;
    pending;
    overdue;
    completionRate;
    averageDuration;
    completedToday;
    scheduledToday;
    periods;
    byStatus;
    byPriority;
    byType;
}
exports.CleaningTaskStatsData = CleaningTaskStatsData;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total tasks' }),
    __metadata("design:type", Number)
], CleaningTaskStatsData.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Completed tasks' }),
    __metadata("design:type", Number)
], CleaningTaskStatsData.prototype, "completed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'In-progress tasks' }),
    __metadata("design:type", Number)
], CleaningTaskStatsData.prototype, "inProgress", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Pending tasks' }),
    __metadata("design:type", Number)
], CleaningTaskStatsData.prototype, "pending", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Overdue tasks' }),
    __metadata("design:type", Number)
], CleaningTaskStatsData.prototype, "overdue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Completion rate (0-100)' }),
    __metadata("design:type", Number)
], CleaningTaskStatsData.prototype, "completionRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Average duration in minutes (0 = chưa có dữ liệu)' }),
    __metadata("design:type", Number)
], CleaningTaskStatsData.prototype, "averageDuration", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Việc hoàn thành HÔM NAY (múi giờ khách sạn)' }),
    __metadata("design:type", Number)
], CleaningTaskStatsData.prototype, "completedToday", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Việc có lịch HÔM NAY, không tính huỷ' }),
    __metadata("design:type", Number)
], CleaningTaskStatsData.prototype, "scheduledToday", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Hiệu suất theo kỳ tính từ dữ liệu thật', type: TaskStatsPeriods }),
    __metadata("design:type", TaskStatsPeriods)
], CleaningTaskStatsData.prototype, "periods", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'BL-198: số việc theo trạng thái (gồm CANCELLED) cho chip lọc của app', type: 'object', additionalProperties: { type: 'number' } }),
    __metadata("design:type", Object)
], CleaningTaskStatsData.prototype, "byStatus", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'BL-198: số việc theo ưu tiên', type: 'object', additionalProperties: { type: 'number' } }),
    __metadata("design:type", Object)
], CleaningTaskStatsData.prototype, "byPriority", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'BL-198: số việc theo loại việc', type: 'object', additionalProperties: { type: 'number' } }),
    __metadata("design:type", Object)
], CleaningTaskStatsData.prototype, "byType", void 0);
/**
 * Get Cleaning Task Stats Request
 * Pattern: housekeeping.cleaning-tasks.stats
 */
class TaskStatsPayload {
    tenantId;
    hotelId;
    staffId;
}
exports.TaskStatsPayload = TaskStatsPayload;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tenant ID' }),
    __metadata("design:type", String)
], TaskStatsPayload.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Hotel ID' }),
    __metadata("design:type", String)
], TaskStatsPayload.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Staff ID (optional, for per-staff stats)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TaskStatsPayload.prototype, "staffId", void 0);
//# sourceMappingURL=cleaning-stats.nats.js.map