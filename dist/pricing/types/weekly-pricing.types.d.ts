/**
 * Room Type Weekly Pricing Types (Layer 1a)
 *
 * Manage room_type_weekly_pricing rows per (hotel × room × weekStartDate).
 * Each row = 1 ISO week (Mon→Sun). DOW override stored as JSONB { "1".."7": price }.
 *
 * NATS namespace: pricing.weekly.*
 * REST base path: /pricing/weekly
 */
export declare enum WeeklyPricingSource {
    CRON = "cron",
    MANUAL = "manual"
}
export type DowOverrides = Record<'1' | '2' | '3' | '4' | '5' | '6' | '7', number>;
/** 1 room type × 1 tuần bị BỎ QUA khi cascade giá tham chiếu (room-type-base-rates) vì tuần
 * đó đang có giá override thủ công (source=manual) — không tự động ghi đè theo giá gốc mới. */
export declare class SkippedCascade {
    roomTypeId: string;
    startDate: string;
}
export declare class WeeklyPricingItem {
    id: string;
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    startDate: string;
    price: number;
    overrides?: Partial<DowOverrides> | null;
    currency: string;
    source: WeeklyPricingSource;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    createdBy?: string | null;
    updatedBy?: string | null;
}
export declare class ListWeeklyRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    dateFrom: string;
    dateTo: string;
    ratePlanId?: string;
}
export declare class ListWeeklyResponse {
    items: WeeklyPricingItem[];
}
export declare class UpsertWeekRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    startDate: string;
    price: number;
    overrides?: Partial<DowOverrides> | null;
    expectedUpdatedAt?: string;
    updatedBy?: string;
    ratePlanId?: string;
    preserveSource?: boolean;
}
export declare class UpsertWeekResponse {
    item: WeeklyPricingItem;
    skippedCascades?: SkippedCascade[];
}
export declare class PreviewRepeatTarget {
    weekStart: string;
    exists: boolean;
    hasOverrides: boolean;
    currentPrice?: number | null;
}
export declare class PreviewRepeatRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    sourceWeekStart: string;
    weeksToCopy: number;
}
export declare class PreviewRepeatResponse {
    source: WeeklyPricingItem;
    targets: PreviewRepeatTarget[];
}
export declare class ExecuteRepeatRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    sourceWeekStart: string;
    weeksToCopy: number;
    decisions: Record<string, 'overwrite' | 'skip'>;
    updatedBy?: string;
}
export declare class ExecuteRepeatResponse {
    created: number;
    overwritten: number;
    skipped: number;
}
export declare class SoftDeleteWeekRequest {
    id: string;
    tenantId: string;
    expectedUpdatedAt: string;
}
export declare class SoftDeleteWeekResponse {
    success: boolean;
    skippedCascades?: SkippedCascade[];
}
export declare class BulkSetWeekRoom {
    roomTypeId: string;
    price: number;
    overrides?: Partial<DowOverrides> | null;
}
export declare class BulkSetWeekRequest {
    tenantId: string;
    hotelId: string;
    startDate: string;
    rooms: BulkSetWeekRoom[];
    updatedBy?: string;
}
export declare class BulkSetWeekResponse {
    upserted: number;
    skippedCascades?: SkippedCascade[];
}
export declare class BootstrapFromBaseRateRequest {
    tenantId: string;
    hotelId: string;
    weeksForward?: number;
    skipExistingWeeks?: boolean;
    updatedBy?: string;
}
export declare class BootstrapFromBaseRateResponse {
    created: number;
    skippedRooms: string[];
}
export declare class ApplyWeekendDaysRequest {
    tenantId: string;
    hotelId: string;
    dryRun: boolean;
    weekendDays: number[];
    previousWeekendDays: number[];
    scope: 'HOTEL' | 'CHAIN';
    previousOwn?: number[] | null;
    updatedBy?: string;
}
export declare class WeekendPriceChange {
    roomTypeId: string;
    date: string;
    oldPrice: number;
    newPrice: number;
}
export declare class WeekendSkippedWeek {
    roomTypeId: string;
    weekStart: string;
}
export declare class ApplyWeekendDaysResponse {
    weekendDays: number[];
    updated: number;
    unchanged: number;
    skippedCustom: number;
    skippedMasterPlan: number;
    changes: WeekendPriceChange[];
    skipped: WeekendSkippedWeek[];
    logId?: string;
    dryRun: boolean;
}
export declare class RestoreWeekendDaysRequest {
    tenantId: string;
    hotelId: string;
    logId: string;
    updatedBy?: string;
}
export declare class RestoreWeekendDaysResponse {
    restored: number;
    skipped: number;
}
export declare class WeekendDaysApplyLogItem {
    logId: string;
    scope: 'HOTEL' | 'CHAIN';
    previousWeekendDays: number[];
    weekendDays: number[];
    previousOwn?: number[] | null;
    updated: number;
    createdAt: string;
    restoredAt?: string | null;
}
export declare class WeekendDaysHotelResult {
    hotelId: string;
    hotelName: string;
    previous: number[];
    next: number[];
    result: ApplyWeekendDaysResponse;
}
/** Xem trước / áp dụng đổi ngày cuối tuần: từng khách sạn chịu ảnh hưởng */
export declare class WeekendDaysChangeResponse {
    scope: 'HOTEL' | 'CHAIN';
    hotels: WeekendDaysHotelResult[];
}
//# sourceMappingURL=weekly-pricing.types.d.ts.map