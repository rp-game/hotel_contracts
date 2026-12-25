/**
 * Room Type Weekly Pricing Types (Layer 1a)
 *
 * Manage room_type_weekly_pricing rows per (hotel × room × weekStartDate).
 * Each row = 1 ISO week (Mon→Sun). DOW override stored as JSONB { "1".."7": price }.
 *
 * NATS namespace: pricing.weekly.*
 * REST base path: /pricing/weekly
 */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum WeeklyPricingSource {
  CRON = 'cron',
  MANUAL = 'manual',
}

export type DowOverrides = Record<'1' | '2' | '3' | '4' | '5' | '6' | '7', number>;

/** 1 room type × 1 tuần bị BỎ QUA khi cascade giá tham chiếu (room-type-base-rates) vì tuần
 * đó đang có giá override thủ công (source=manual) — không tự động ghi đè theo giá gốc mới. */
export class SkippedCascade {
  @ApiProperty() roomTypeId: string;
  @ApiProperty({ description: 'Monday of the ISO week (YYYY-MM-DD)' }) startDate: string;
}

export class WeeklyPricingItem {
  @ApiProperty() id: string;
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() roomTypeId: string;
  @ApiProperty({ description: 'Monday of the ISO week (YYYY-MM-DD)' }) startDate: string;
  @ApiProperty({ description: 'Uniform week price (VND)' }) price: number;
  @ApiPropertyOptional({
    type: 'object',
    additionalProperties: { type: 'number' },
    nullable: true,
    description: 'Sparse DOW override map: { "1".."7": price }',
  })
  overrides?: Partial<DowOverrides> | null;
  @ApiProperty() currency: string;
  @ApiProperty({ enum: WeeklyPricingSource }) source: WeeklyPricingSource;
  @ApiProperty() isActive: boolean;
  @ApiProperty() createdAt: string;
  @ApiProperty() updatedAt: string;
  @ApiPropertyOptional({ nullable: true }) createdBy?: string | null;
  @ApiPropertyOptional({ nullable: true }) updatedBy?: string | null;
}

// ─── List ────────────────────────────────────────────────────────────────

export class ListWeeklyRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() roomTypeId: string;
  @ApiProperty({ description: 'YYYY-MM-DD' }) dateFrom: string;
  @ApiProperty({ description: 'YYYY-MM-DD' }) dateTo: string;
  @ApiPropertyOptional({ description: 'Có → giá weekly RIÊNG của rate plan (MASTER); không → foundation room type' })
  ratePlanId?: string;
}

export class ListWeeklyResponse {
  @ApiProperty({ type: [WeeklyPricingItem] }) items: WeeklyPricingItem[];
}

// ─── Upsert week ─────────────────────────────────────────────────────────

export class UpsertWeekRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() roomTypeId: string;
  @ApiProperty({ description: 'Monday of week (YYYY-MM-DD)' }) startDate: string;
  @ApiProperty() price: number;
  @ApiPropertyOptional({
    type: 'object',
    additionalProperties: { type: 'number' },
    nullable: true,
  })
  overrides?: Partial<DowOverrides> | null;
  @ApiPropertyOptional({ description: 'Optimistic lock token (ISO updatedAt)' })
  expectedUpdatedAt?: string;
  @ApiPropertyOptional() updatedBy?: string;
  @ApiPropertyOptional({ description: 'Có → ghi giá weekly RIÊNG của rate plan (MASTER); không → foundation room type' })
  ratePlanId?: string;
  @ApiPropertyOptional({
    description:
      'true khi call này chỉ GỠ 1 override ngày để trả về giá kế thừa (không phải staff nhập giá tay mới) — ' +
      'giữ nguyên source hiện có của row (vd "cron" từ cascade tham chiếu), không ép về "manual".',
  })
  preserveSource?: boolean;
}

export class UpsertWeekResponse {
  @ApiProperty() item: WeeklyPricingItem;
  @ApiPropertyOptional({ type: [SkippedCascade] }) skippedCascades?: SkippedCascade[];
}

// ─── Preview repeat ──────────────────────────────────────────────────────

export class PreviewRepeatTarget {
  @ApiProperty({ description: 'Monday of target week (YYYY-MM-DD)' }) weekStart: string;
  @ApiProperty() exists: boolean;
  @ApiProperty() hasOverrides: boolean;
  @ApiPropertyOptional({ type: Number, nullable: true }) currentPrice?: number | null;
}

export class PreviewRepeatRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() roomTypeId: string;
  @ApiProperty() sourceWeekStart: string;
  @ApiProperty({ description: '1..104' }) weeksToCopy: number;
}

export class PreviewRepeatResponse {
  @ApiProperty() source: WeeklyPricingItem;
  @ApiProperty({ type: [PreviewRepeatTarget] }) targets: PreviewRepeatTarget[];
}

// ─── Execute repeat ──────────────────────────────────────────────────────

export class ExecuteRepeatRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() roomTypeId: string;
  @ApiProperty() sourceWeekStart: string;
  @ApiProperty() weeksToCopy: number;
  @ApiProperty({
    type: 'object',
    additionalProperties: { type: 'string', enum: ['overwrite', 'skip'] },
    description: 'Per-week decision keyed by weekStart YYYY-MM-DD',
  })
  decisions: Record<string, 'overwrite' | 'skip'>;
  @ApiPropertyOptional() updatedBy?: string;
}

export class ExecuteRepeatResponse {
  @ApiProperty() created: number;
  @ApiProperty() overwritten: number;
  @ApiProperty() skipped: number;
}

// ─── Soft delete ─────────────────────────────────────────────────────────

export class SoftDeleteWeekRequest {
  @ApiProperty() id: string;
  @ApiProperty() tenantId: string;
  @ApiProperty({ description: 'Optimistic lock token' }) expectedUpdatedAt: string;
}

export class SoftDeleteWeekResponse {
  @ApiProperty() success: boolean;
  @ApiPropertyOptional({ type: [SkippedCascade] }) skippedCascades?: SkippedCascade[];
}

// ─── Bulk set 1 week × N rooms ───────────────────────────────────────────

export class BulkSetWeekRoom {
  @ApiProperty() roomTypeId: string;
  @ApiProperty() price: number;
  @ApiPropertyOptional({
    type: 'object',
    additionalProperties: { type: 'number' },
    nullable: true,
  })
  overrides?: Partial<DowOverrides> | null;
}

export class BulkSetWeekRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() startDate: string;
  @ApiProperty({ type: [BulkSetWeekRoom] }) rooms: BulkSetWeekRoom[];
  @ApiPropertyOptional() updatedBy?: string;
}

export class BulkSetWeekResponse {
  @ApiProperty() upserted: number;
  @ApiPropertyOptional({ type: [SkippedCascade] }) skippedCascades?: SkippedCascade[];
}

// ─── Bootstrap from base_rate ────────────────────────────────────────────

export class BootstrapFromBaseRateRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiPropertyOptional({ description: 'Default 52' }) weeksForward?: number;
  @ApiPropertyOptional({ description: 'Default true' }) skipExistingWeeks?: boolean;
  @ApiPropertyOptional() updatedBy?: string;
}

export class BootstrapFromBaseRateResponse {
  @ApiProperty() created: number;
  @ApiProperty({ type: [String] }) skippedRooms: string[];
}

// ─── Áp định nghĩa cuối tuần lên các tuần đã tạo (BL-124/BL-274) ───────────

export class ApplyWeekendDaysRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty({ description: 'true = chỉ xem trước, không ghi' }) dryRun: boolean;
  @ApiProperty({ type: [Number], description: 'Định nghĩa mới (ISO 1=T2..7=CN)' }) weekendDays: number[];
  @ApiProperty({ type: [Number], description: 'Định nghĩa đang dùng trước khi đổi' }) previousWeekendDays: number[];
  @ApiProperty({ enum: ['HOTEL', 'CHAIN'], description: 'Cấp được đổi' }) scope: 'HOTEL' | 'CHAIN';
  @ApiPropertyOptional({ type: [Number], nullable: true, description: 'Khai riêng của cấp đó trước khi đổi (null = chưa khai), dùng khi khôi phục' }) previousOwn?: number[] | null;
  @ApiPropertyOptional() updatedBy?: string;
}

export class WeekendPriceChange {
  @ApiProperty() roomTypeId: string;
  @ApiProperty({ description: 'YYYY-MM-DD' }) date: string;
  @ApiProperty() oldPrice: number;
  @ApiProperty() newPrice: number;
}

export class WeekendSkippedWeek {
  @ApiProperty() roomTypeId: string;
  @ApiProperty({ description: 'Thứ Hai của tuần, YYYY-MM-DD' }) weekStart: string;
}

export class ApplyWeekendDaysResponse {
  @ApiProperty({ type: [Number] }) weekendDays: number[];
  @ApiProperty({ description: 'Số dòng tuần sẽ/đã đổi' }) updated: number;
  @ApiProperty({ description: 'Số dòng không cần đổi' }) unchanged: number;
  @ApiProperty({ description: 'Số dòng giá gõ tay, giữ nguyên' }) skippedCustom: number;
  @ApiProperty({ description: 'Số dòng giá tuần riêng của gói chính (master), giữ nguyên' }) skippedMasterPlan: number;
  @ApiProperty({ type: [WeekendPriceChange] }) changes: WeekendPriceChange[];
  @ApiProperty({ type: [WeekendSkippedWeek] }) skipped: WeekendSkippedWeek[];
  @ApiPropertyOptional({ description: 'Mã bản sao lưu để khôi phục (chỉ khi đã ghi)' }) logId?: string;
  @ApiProperty() dryRun: boolean;
}

export class RestoreWeekendDaysRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() logId: string;
  @ApiPropertyOptional() updatedBy?: string;
}

export class RestoreWeekendDaysResponse {
  @ApiProperty() restored: number;
  @ApiProperty({ description: 'Số dòng đã bị sửa sau lần áp dụng, giữ nguyên' }) skipped: number;
}

export class WeekendDaysApplyLogItem {
  @ApiProperty() logId: string;
  @ApiProperty({ enum: ['HOTEL', 'CHAIN'] }) scope: 'HOTEL' | 'CHAIN';
  @ApiProperty({ type: [Number] }) previousWeekendDays: number[];
  @ApiProperty({ type: [Number] }) weekendDays: number[];
  @ApiPropertyOptional({ type: [Number], nullable: true }) previousOwn?: number[] | null;
  @ApiProperty() updated: number;
  @ApiProperty() createdAt: string;
  @ApiPropertyOptional({ nullable: true }) restoredAt?: string | null;
}

export class WeekendDaysHotelResult {
  @ApiProperty() hotelId: string;
  @ApiProperty() hotelName: string;
  @ApiProperty({ type: [Number] }) previous: number[];
  @ApiProperty({ type: [Number] }) next: number[];
  @ApiProperty({ type: ApplyWeekendDaysResponse }) result: ApplyWeekendDaysResponse;
}

/** Xem trước / áp dụng đổi ngày cuối tuần: từng khách sạn chịu ảnh hưởng */
export class WeekendDaysChangeResponse {
  @ApiProperty({ enum: ['HOTEL', 'CHAIN'] }) scope: 'HOTEL' | 'CHAIN';
  @ApiProperty({ type: [WeekendDaysHotelResult] }) hotels: WeekendDaysHotelResult[];
}
