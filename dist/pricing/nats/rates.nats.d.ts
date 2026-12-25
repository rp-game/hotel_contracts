/**
 * Rates Core NATS Contracts
 *
 * Handles base rate management, dynamic calculations, and bulk operations.
 * Core pricing module for room rates and restrictions.
 */
import { NatsResponse } from '../../common/nats-response.interface';
import { Rate, DynamicRateCalculation, BulkCreateRatesResult, BulkUpdateRatesResult } from '../types';
/**
 * NATS Pattern: pricing.rates.get
 *
 * Get rates with filtering and pagination
 */
export interface GetRatesRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId?: string;
    checkIn?: string;
    startDate?: string;
    checkOut?: string;
    endDate?: string;
    guests?: number;
    channel?: string;
    page?: number;
    limit?: number;
}
export declare class RateDetails {
    weekdayRate: number;
    weekendRate: number;
    extraPersonCharge: number;
}
export declare class RoomRateResponse {
    id: string | null;
    roomTypeId: string;
    roomTypeName: string;
    baseRate: number;
    currentRate: number;
    currency: string;
    availableRooms: number;
    rateDetails: RateDetails;
}
export declare class GetRatesResponse {
    tenantId: string;
    hotelId: string;
    roomTypes: RoomRateResponse[];
}
export type GetRatesNatsResponse = NatsResponse<GetRatesResponse>;
/**
 * NATS Pattern: pricing.rates.calculate
 *
 * Calculate rate for a booking with all adjustments applied
 */
export interface CalculateRateRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    checkIn: string;
    checkOut: string;
    guests?: number;
    channel?: string;
    promoCode?: string;
    promotionCodes?: string[];
    /** Pre-validated promotion ID — skips auto-find, uses this specific promotion */
    promotionId?: string;
    corporateId?: string;
    loyaltyId?: string;
    bookingType?: string;
    startTime?: string;
    endTime?: string;
    /** Hotel tax configuration, passed by caller to avoid cross-service fetch */
    taxConfiguration?: {
        vatRate: number;
        serviceChargeRate: number;
    };
    /** Currency rounding unit from hotel settings (e.g. 1 for VND, 0.01 for USD) */
    currencyRounding?: number;
    /** Rate plan ID — if provided, pricing-service applies derivation in pipeline */
    ratePlanId?: string;
    /** Booking source (WALK_IN, WEBSITE, OTA, CORPORATE, TRAVEL_AGENT, DIRECT) */
    source?: string;
    /** Đơn đang tính lại: khuyến mãi đơn đang giữ không bị chặn bởi giới hạn lượt do chính nó */
    bookingId?: string;
    /** Thời điểm tạo đơn (ISO) — mốc cho đặt trước X ngày và flash sale; thiếu = bây giờ */
    bookedAt?: string;
    /** Khách của đơn (giới hạn lượt mỗi khách) */
    customerId?: string;
    /** Số phòng của đơn (điều kiện tối thiểu số phòng) */
    totalRooms?: number;
}
/**
 * Batch calculate rates for multiple rate plans at once.
 * Used by frontend to display rate plan options with prices.
 * NOTE: Does NOT apply promotions — only base + seasonal + dynamic + LOS + derivation.
 */
export declare class CalculateRateForPlansRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    checkIn: string;
    checkOut: string;
    guests?: number;
    ratePlanIds: string[];
    source?: string;
    taxConfiguration?: {
        vatRate: number;
        serviceChargeRate: number;
    };
    currencyRounding?: number;
}
export declare class PerNightDetail {
    date: string;
    dayOfWeek: string;
    dayType: 'Cuối tuần' | 'Ngày thường';
    netRate: number;
    grossRate: number;
}
export declare class AdjustmentDetail {
    name: string;
    description: string;
    percentage: number;
    amount: number;
}
export declare class RateForPlansBreakdown {
    perNightDetails: PerNightDetail[];
    adjustments: AdjustmentDetail[];
    serviceChargeRate: number;
    serviceChargeAmount: number;
    vatRate: number;
    vatAmount: number;
    totalTax: number;
    totalNet: number;
    totalGross: number;
    summary: string;
}
export declare class CalculateRateForPlanItem {
    ratePlanId: string;
    ratePlanName: string;
    finalRate: number;
    perNightRate: number;
    derivation?: {
        type: 'PERCENTAGE' | 'AMOUNT';
        value: number;
    };
    breakdown?: RateForPlansBreakdown;
}
export declare class CalculateRateForPlansResponse {
    baseRate: number;
    nights: number;
    taxConfiguration?: {
        vatRate: number;
        serviceChargeRate: number;
    };
    plans: CalculateRateForPlanItem[];
    baseBreakdown?: RateForPlansBreakdown;
}
export declare class CalculateRateResponse {
    data: DynamicRateCalculation;
}
export type CalculateRateNatsResponse = NatsResponse<CalculateRateResponse>;
/**
 * NATS Pattern: pricing.rates.update
 */
export interface UpdateRateRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    ratePlanId?: string;
    baseRate: number;
    startDate: string;
    endDate: string;
}
export declare class UpdateRateResponse {
    data: Rate;
}
export type UpdateRateNatsResponse = NatsResponse<UpdateRateResponse>;
/**
 * NATS Pattern: pricing.rates.sync
 */
export interface SyncRatesRequest {
    tenantId: string;
    hotelId: string;
    roomTypeIds?: string[];
    source?: string;
    forceSync?: boolean;
}
export declare class SyncRatesData {
    synced: number;
    skipped: number;
    errors: number;
}
export declare class SyncRatesResponse {
    data: SyncRatesData;
}
export type SyncRatesNatsResponse = NatsResponse<SyncRatesResponse>;
/**
 * NATS Pattern: pricing.rates.getById
 */
export interface GetRateByIdRequest {
    id: string;
    tenantId: string;
}
export declare class GetRateByIdResponse {
    data: Rate;
}
export type GetRateByIdNatsResponse = NatsResponse<GetRateByIdResponse>;
/**
 * NATS Pattern: pricing.rates.create
 */
export interface CreateRateRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    ratePlanId?: string;
    baseRate: number;
    startDate: string;
    endDate: string;
    isActive?: boolean;
}
export declare class CreateRateResponse {
    data: Rate;
}
export type CreateRateNatsResponse = NatsResponse<CreateRateResponse>;
/**
 * NATS Pattern: pricing.rates.updateById
 */
export interface UpdateRateByIdRequest {
    id: string;
    tenantId: string;
    hotelId: string;
    ratePlanId?: string;
    baseRate?: number;
    startDate?: string;
    endDate?: string;
}
export interface UpdateRateByIdResponse {
    data: Rate;
}
export type UpdateRateByIdNatsResponse = NatsResponse<UpdateRateByIdResponse>;
/**
 * NATS Pattern: pricing.rates.delete
 */
export declare class DeleteRateRequest {
    id: string;
    tenantId: string;
}
export declare class DeleteRateResponse {
    success: boolean;
    message: string;
}
export type DeleteRateNatsResponse = NatsResponse<DeleteRateResponse>;
/**
 * NATS Pattern: pricing.rates.getByRoomType
 */
export interface GetRatesByRoomTypeRequest {
    roomTypeId: string;
    query: {
        startDate?: string;
        endDate?: string;
        ratePlanId?: string;
    };
}
export interface GetRatesByRoomTypeResponse {
    data: Rate[];
}
export type GetRatesByRoomTypeNatsResponse = NatsResponse<GetRatesByRoomTypeResponse>;
/**
 * NATS Pattern: pricing.rates.bulk.create
 */
export interface BulkCreateRatesRequest {
    tenantId: string;
    hotelId: string;
    rates: Array<{
        roomTypeId: string;
        ratePlanId?: string;
        baseRate: number;
        dateFrom: string;
        dateTo: string;
        status?: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
    }>;
}
export interface BulkCreateRatesResponse {
    data: BulkCreateRatesResult;
}
export type BulkCreateRatesNatsResponse = NatsResponse<BulkCreateRatesResponse>;
/**
 * NATS Pattern: pricing.rates.bulk.update
 */
export interface BulkUpdateRatesRequest {
    tenantId: string;
    hotelId: string;
    updates: Array<{
        id: string;
        data: {
            baseRate?: number;
            effectiveFrom?: string;
            effectiveTo?: string;
        };
    }>;
}
export interface BulkUpdateRatesResponse {
    data: BulkUpdateRatesResult;
}
export type BulkUpdateRatesNatsResponse = NatsResponse<BulkUpdateRatesResponse>;
/**
 * NATS Pattern: pricing.rates.dynamic.calculate
 */
export interface CalculateDynamicRateRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    checkIn: string;
    checkOut: string;
    guests?: number;
}
export interface CalculateDynamicRateResponse {
    data: DynamicRateCalculation;
}
export type CalculateDynamicRateNatsResponse = NatsResponse<CalculateDynamicRateResponse>;
/**
 * NATS Pattern: pricing.rate.update
 */
export interface RateUpdateRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    ratePlanId: string;
    date: string;
    basePrice: number;
    extraAdultCharge?: number;
    extraChildCharge?: number;
    source: string;
    trackingId?: string;
}
export interface RateUpdateResponse {
    success: boolean;
    message: string;
    source: string;
}
export type RateUpdateNatsResponse = NatsResponse<RateUpdateResponse>;
/**
 * NATS Pattern: pricing.restrictions.update
 */
export interface RestrictionsUpdateRequest {
    tenantId: string;
    hotelId: string;
    roomTypeId: string;
    ratePlanId: string;
    date: string;
    restrictions: {
        minStay: number;
        maxStay: number;
        closedToArrival: boolean;
        closedToDeparture: boolean;
        stopSell: boolean;
    };
    source: string;
    trackingId?: string;
}
export interface RestrictionsUpdateResponse {
    success: boolean;
    message: string;
    source: string;
    reason?: string;
}
export type RestrictionsUpdateNatsResponse = NatsResponse<RestrictionsUpdateResponse>;
//# sourceMappingURL=rates.nats.d.ts.map