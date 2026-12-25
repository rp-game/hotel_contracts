/**
 * Promotions NATS Contracts - Centralized
 *
 * IMPORTANT: These are the SINGLE SOURCE OF TRUTH for NATS messaging
 * - Used by pricing-service NATS handlers
 * - Used by API Gateway NATS clients
 * - All classes have validators for runtime safety
 *
 * @verified_date 2026-02-13
 */
import { NatsResponse } from '../../common/nats-response.interface';
import { PromotionDto, PromotionsPaginatedResponseDto, PromotionStatus, PromotionConditionsDto, PromotionScope } from '../types';
import { SalesChannel } from '../../common/enums/sales-channel.enum';
/**
 * Get promotions request with pagination and filtering
 */
export declare class GetPromotionsRequest {
    tenantId: string;
    hotelId?: string;
    chainId?: string;
    roomTypeId?: string;
    checkIn?: string;
    checkOut?: string;
    promoCode?: string;
    status?: PromotionStatus;
    isActive?: boolean;
    discountType?: 'PERCENTAGE' | 'FIXED' | 'FREE_NIGHT';
    search?: string;
    page?: number;
    limit?: number;
}
/**
 * Create promotion request
 */
export declare class CreatePromotionRequest {
    tenantId: string;
    hotelId?: string;
    promotionScope?: PromotionScope;
    name: string;
    code: string;
    description?: string;
    startDate: string;
    endDate: string;
    discountType: 'PERCENTAGE' | 'FIXED' | 'FREE_NIGHT';
    discountValue: number;
    freeNightStayRequired?: number;
    freeNightCount?: number;
    applicableRoomTypes?: string[];
    applicableRatePlanIds?: string[];
    applicableChannels?: string[];
    applicableSources?: SalesChannel[];
    minimumStay?: number;
    maximumStay?: number;
    minimumAdvanceBookingDays?: number;
    maximumAdvanceBookingDays?: number;
    blackoutDates?: string[];
    usageLimit?: number;
    maxUsagePerCustomer?: number;
    flashSaleStartTime?: string;
    flashSaleEndTime?: string;
    conditions?: PromotionConditionsDto;
    isActive?: boolean;
    isAutoApply?: boolean;
    performedBy?: string;
    performedByName?: string;
}
/**
 * Update promotion request
 * All fields optional except ID
 */
export declare class UpdatePromotionRequest {
    id?: string;
    tenantId: string;
    hotelId?: string;
    name?: string;
    code?: string;
    description?: string;
    startDate?: string;
    endDate?: string;
    discountType?: 'PERCENTAGE' | 'FIXED' | 'FREE_NIGHT';
    discountValue?: number;
    freeNightStayRequired?: number;
    freeNightCount?: number;
    applicableRoomTypes?: string[];
    applicableRatePlanIds?: string[];
    applicableChannels?: string[];
    applicableSources?: SalesChannel[];
    minimumStay?: number;
    maximumStay?: number;
    minimumAdvanceBookingDays?: number;
    maximumAdvanceBookingDays?: number;
    blackoutDates?: string[];
    usageLimit?: number;
    maxUsagePerCustomer?: number;
    flashSaleStartTime?: string;
    flashSaleEndTime?: string;
    conditions?: PromotionConditionsDto;
    isActive?: boolean;
    isAutoApply?: boolean;
    performedBy?: string;
    performedByName?: string;
}
/**
 * Delete promotion request
 */
export declare class DeletePromotionRequest {
    id: string;
    tenantId: string;
    hotelId?: string;
    performedBy?: string;
    performedByName?: string;
}
/**
 * Validate promotion code request
 */
export declare class ValidatePromotionRequest {
    tenantId: string;
    hotelId: string;
    promotionCode: string;
    roomTypeId: string;
    checkIn: string;
    checkOut: string;
    bookingAmount: number;
    chainId?: string;
    customerId?: string;
    totalRooms?: number;
    ratePlanId?: string;
    source?: SalesChannel;
}
/**
 * Validate promotion response
 */
export declare class ValidatePromotionResponse {
    isValid: boolean;
    promotionId?: string;
    promoCode: string;
    discountType?: 'PERCENTAGE' | 'FIXED' | 'FREE_NIGHT';
    discountValue?: number;
    errorCode?: string;
    message?: string;
    params?: Record<string, any>;
    applicableAmount?: number;
    finalAmount?: number;
}
/**
 * Delete promotion response
 */
export declare class DeletePromotionResponse {
    success: boolean;
    message?: string;
}
export declare class UsePromotionNatsRequest {
    tenantId: string;
    promotionId: string;
    bookingId: string;
    customerId?: string;
    hotelId: string;
    discountAmount: number;
    discountType: string;
    originalAmount: number;
}
export declare class UnusePromotionNatsRequest {
    tenantId: string;
    promotionId: string;
    bookingId: string;
}
/** Đồng bộ lượt dùng khuyến mãi của một đơn theo những gì đang áp (gọi khi tạo, tính lại, huỷ đơn). */
export declare class SyncPromotionUsageNatsRequest {
    tenantId: string;
    hotelId: string;
    bookingId: string;
    customerId?: string;
    /** Tổng tiền phòng trước giảm */
    originalAmount: number;
    /** Rỗng = hoàn mọi lượt của đơn */
    applied: {
        promotionId: string;
        discountType: string;
        discountAmount: number;
    }[];
}
export declare class GetPromotionUsageNatsRequest {
    tenantId: string;
    promotionId: string;
    page?: number;
    limit?: number;
}
export declare class PromotionUsageDto {
    id: string;
    promotionId: string;
    bookingId: string;
    customerId?: string;
    hotelId: string;
    discountAmount: number;
    discountType: string;
    originalAmount: number;
    status: string;
    usedAt: string;
    reversedAt?: string;
}
export type GetPromotionsNatsResponse = NatsResponse<PromotionsPaginatedResponseDto>;
export type GetPromotionByIdNatsResponse = NatsResponse<PromotionDto>;
export type CreatePromotionNatsResponse = NatsResponse<PromotionDto>;
export type UpdatePromotionNatsResponse = NatsResponse<PromotionDto>;
export type DeletePromotionNatsResponse = NatsResponse<DeletePromotionResponse>;
export type ValidatePromotionNatsResponse = NatsResponse<ValidatePromotionResponse>;
export type UsePromotionNatsResponse = NatsResponse<{
    promotionId: string;
    currentUses: number;
    maxUses: number;
    isActive: boolean;
}>;
export type UnusePromotionNatsResponse = NatsResponse<{
    promotionId: string;
    currentUses: number;
    isActive: boolean;
}>;
export type GetPromotionUsageNatsResponse = NatsResponse<{
    data: PromotionUsageDto[];
    total: number;
}>;
export declare class GetPromotionAnalyticsNatsRequest {
    tenantId: string;
    hotelId?: string;
    dateFrom?: string;
    dateTo?: string;
    promotionId?: string;
}
export declare class PromotionAnalyticsTopItem {
    promotionId: string;
    code: string;
    name: string;
    usages: number;
    totalDiscount: number;
}
export declare class PromotionAnalyticsDto {
    totalUsages: number;
    totalDiscount: number;
    totalBookings: number;
    topPromotions: PromotionAnalyticsTopItem[];
}
export type GetPromotionAnalyticsNatsResponse = NatsResponse<PromotionAnalyticsDto>;
export type GetPromotionsRequest_Legacy = GetPromotionsRequest;
export type GetPromotionsResponse = PromotionsPaginatedResponseDto;
//# sourceMappingURL=promotions.nats.d.ts.map