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

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsUUID,
  IsString,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsArray,
  ValidateNested,
  Min,
  Max,
  MaxLength
} from 'class-validator';
import { Type } from 'class-transformer';
import { NatsResponse } from '../../common/nats-response.interface';
import { PromotionDto, PromotionsPaginatedResponseDto, PromotionStatus, PromotionConditionsDto, PromotionScope } from '../types';
import { SalesChannel } from '../../common/enums/sales-channel.enum';

// ============================================================================
// Query/Request DTOs
// ============================================================================

/**
 * Get promotions request with pagination and filtering
 */
export class GetPromotionsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  @IsUUID()
  tenantId: string;

  @ApiPropertyOptional({ description: 'Hotel ID — omit for chain-level promotions' })
  @IsOptional()
  @IsUUID()
  hotelId?: string;

  @ApiPropertyOptional({ description: 'Chain tenant ID — when provided, includes chain-level promotions in results' })
  @IsOptional()
  @IsUUID()
  chainId?: string;

  @ApiPropertyOptional({ description: 'Filter by room type ID' })
  @IsOptional()
  @IsUUID()
  roomTypeId?: string;

  @ApiPropertyOptional({ description: 'Filter by check-in date (YYYY-MM-DD)' })
  @IsOptional()
  @IsDateString()
  checkIn?: string;

  @ApiPropertyOptional({ description: 'Filter by check-out date (YYYY-MM-DD)' })
  @IsOptional()
  @IsDateString()
  checkOut?: string;

  @ApiPropertyOptional({ description: 'Filter by promotion code' })
  @IsOptional()
  @IsString()
  promoCode?: string;

  @ApiPropertyOptional({
    description: 'Filter by promotion status',
    enum: ['ACTIVE', 'INACTIVE', 'EXPIRED', 'UPCOMING']
  })
  @IsOptional()
  @IsEnum(['ACTIVE', 'INACTIVE', 'EXPIRED', 'UPCOMING'])
  status?: PromotionStatus;

  @ApiPropertyOptional({ description: 'Filter by isActive flag' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ description: 'Filter by discount type' })
  @IsOptional()
  @IsEnum(['PERCENTAGE', 'FIXED', 'FREE_NIGHT'])
  discountType?: 'PERCENTAGE' | 'FIXED' | 'FREE_NIGHT';

  @ApiPropertyOptional({ description: 'Search by name or code' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Page number', minimum: 1, default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ description: 'Items per page', minimum: 1, maximum: 100, default: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number;
}

/**
 * Create promotion request
 */
export class CreatePromotionRequest {
  @ApiProperty({ description: 'Tenant ID' })
  @IsUUID()
  tenantId: string;

  @ApiPropertyOptional({ description: 'Hotel ID — required for HOTEL scope, omit for CHAIN scope' })
  @IsOptional()
  @IsUUID()
  hotelId?: string;

  @ApiProperty({
    description: 'Promotion scope: HOTEL = specific hotel only, CHAIN = all hotels in chain',
    enum: ['HOTEL', 'CHAIN'],
    default: 'HOTEL',
    required: false
  })
  @IsOptional()
  @IsEnum(['HOTEL', 'CHAIN'])
  promotionScope?: PromotionScope;

  @ApiProperty({ description: 'Promotion name', maxLength: 100 })
  @IsString()
  @MaxLength(100)
  name: string;

  @ApiProperty({ description: 'Promotion code (unique)', maxLength: 50 })
  @IsString()
  @MaxLength(50)
  code: string;

  @ApiPropertyOptional({ description: 'Promotion description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ description: 'Start date (YYYY-MM-DD)' })
  @IsDateString()
  startDate: string;

  @ApiProperty({ description: 'End date (YYYY-MM-DD)' })
  @IsDateString()
  endDate: string;

  @ApiProperty({ description: 'Discount type', enum: ['PERCENTAGE', 'FIXED', 'FREE_NIGHT'] })
  @IsEnum(['PERCENTAGE', 'FIXED', 'FREE_NIGHT'])
  discountType: 'PERCENTAGE' | 'FIXED' | 'FREE_NIGHT';

  @ApiProperty({ description: 'Discount value (not used for FREE_NIGHT)' })
  @IsNumber()
  @Min(0)
  discountValue: number;

  @ApiPropertyOptional({ description: 'Minimum nights to qualify for free night (FREE_NIGHT only)', example: 3, minimum: 2 })
  @IsOptional()
  @IsNumber()
  @Min(2)
  freeNightStayRequired?: number;

  @ApiPropertyOptional({ description: 'Number of free nights to award (FREE_NIGHT only)', example: 1, minimum: 1, default: 1 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  freeNightCount?: number;

  @ApiPropertyOptional({ description: 'Applicable room type IDs', type: [String] })
  @IsOptional()
  @IsArray()
  @IsUUID(undefined, { each: true })
  applicableRoomTypes?: string[];

  @ApiPropertyOptional({ description: 'Gói giá được áp dụng; rỗng/null = mọi gói', type: [String] })
  @IsOptional()
  @IsArray()
  @IsUUID(undefined, { each: true })
  applicableRatePlanIds?: string[];

  @ApiPropertyOptional({ description: 'Applicable channels', type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  applicableChannels?: string[];

  @ApiPropertyOptional({ description: 'Applicable sales channels (booking sources); empty = all', enum: SalesChannel, isArray: true })
  @IsOptional()
  @IsArray()
  @IsEnum(SalesChannel, { each: true })
  applicableSources?: SalesChannel[];

  @ApiPropertyOptional({ description: 'Minimum stay in nights', minimum: 1 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  minimumStay?: number;

  @ApiPropertyOptional({ description: 'Maximum stay in nights', minimum: 1 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  maximumStay?: number;

  @ApiPropertyOptional({ description: 'Minimum advance booking days', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minimumAdvanceBookingDays?: number;

  @ApiPropertyOptional({ description: 'Maximum advance booking days', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maximumAdvanceBookingDays?: number;

  @ApiPropertyOptional({ description: 'Blackout dates (YYYY-MM-DD)', type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  blackoutDates?: string[];

  @ApiPropertyOptional({ description: 'Usage limit (0 = unlimited)', minimum: 0, default: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  usageLimit?: number;

  @ApiPropertyOptional({ description: 'Max usage per customer (null = unlimited)', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maxUsagePerCustomer?: number;

  @ApiPropertyOptional({ description: 'Flash sale start time in hotel local time (HH:mm)', example: '10:00' })
  @IsOptional()
  @IsString()
  flashSaleStartTime?: string;

  @ApiPropertyOptional({ description: 'Flash sale end time in hotel local time (HH:mm)', example: '14:00' })
  @IsOptional()
  @IsString()
  flashSaleEndTime?: string;

  @ApiPropertyOptional({ description: 'Additional conditions', type: () => PromotionConditionsDto })
  @IsOptional()
  @ValidateNested()
  @Type(() => PromotionConditionsDto)
  conditions?: PromotionConditionsDto;

  @ApiPropertyOptional({ description: 'Active status', default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ description: 'Auto-apply (tự động áp dụng, không cần mã)', default: false })
  @IsOptional()
  @IsBoolean()
  isAutoApply?: boolean;

  @ApiPropertyOptional({ description: 'User ID performing the action (for audit log)' })
  @IsOptional()
  @IsString()
  performedBy?: string;

  @ApiPropertyOptional({ description: 'User name performing the action (for audit log)' })
  @IsOptional()
  @IsString()
  performedByName?: string;
}

/**
 * Update promotion request
 * All fields optional except ID
 */
export class UpdatePromotionRequest {
  @ApiProperty({ description: 'Promotion ID to update', required: false })
  @IsOptional()
  @IsUUID()
  id?: string;

  @ApiProperty({ description: 'Tenant ID' })
  @IsUUID()
  tenantId: string;

  @ApiPropertyOptional({ description: 'Hotel ID — required for HOTEL scope promotions' })
  @IsOptional()
  @IsUUID()
  hotelId?: string;

  @ApiPropertyOptional({ description: 'Updated name', maxLength: 100 })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  name?: string;

  @ApiPropertyOptional({ description: 'Updated code', maxLength: 50 })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  code?: string;

  @ApiPropertyOptional({ description: 'Updated description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Updated start date (YYYY-MM-DD)' })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiPropertyOptional({ description: 'Updated end date (YYYY-MM-DD)' })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({ description: 'Updated discount type', enum: ['PERCENTAGE', 'FIXED', 'FREE_NIGHT'] })
  @IsOptional()
  @IsEnum(['PERCENTAGE', 'FIXED', 'FREE_NIGHT'])
  discountType?: 'PERCENTAGE' | 'FIXED' | 'FREE_NIGHT';

  @ApiPropertyOptional({ description: 'Updated discount value', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  discountValue?: number;

  @ApiPropertyOptional({ description: 'Minimum nights to qualify for free night (FREE_NIGHT only)', minimum: 2 })
  @IsOptional()
  @IsNumber()
  @Min(2)
  freeNightStayRequired?: number;

  @ApiPropertyOptional({ description: 'Number of free nights to award (FREE_NIGHT only)', minimum: 1 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  freeNightCount?: number;

  @ApiPropertyOptional({ description: 'Updated applicable room types', type: [String] })
  @IsOptional()
  @IsArray()
  @IsUUID(undefined, { each: true })
  applicableRoomTypes?: string[];

  @ApiPropertyOptional({ description: 'Gói giá được áp dụng; rỗng/null = mọi gói', type: [String] })
  @IsOptional()
  @IsArray()
  @IsUUID(undefined, { each: true })
  applicableRatePlanIds?: string[];

  @ApiPropertyOptional({ description: 'Updated applicable channels', type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  applicableChannels?: string[];

  @ApiPropertyOptional({ description: 'Updated applicable sales channels (booking sources); empty = all', enum: SalesChannel, isArray: true })
  @IsOptional()
  @IsArray()
  @IsEnum(SalesChannel, { each: true })
  applicableSources?: SalesChannel[];

  @ApiPropertyOptional({ description: 'Updated minimum stay', minimum: 1 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  minimumStay?: number;

  @ApiPropertyOptional({ description: 'Updated maximum stay', minimum: 1 })
  @IsOptional()
  @IsNumber()
  @Min(1)
  maximumStay?: number;

  @ApiPropertyOptional({ description: 'Updated minimum advance booking days', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minimumAdvanceBookingDays?: number;

  @ApiPropertyOptional({ description: 'Updated maximum advance booking days', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maximumAdvanceBookingDays?: number;

  @ApiPropertyOptional({ description: 'Updated blackout dates (YYYY-MM-DD)', type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  blackoutDates?: string[];

  @ApiPropertyOptional({ description: 'Updated usage limit', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  usageLimit?: number;

  @ApiPropertyOptional({ description: 'Max usage per customer (null = unlimited)', minimum: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  maxUsagePerCustomer?: number;

  @ApiPropertyOptional({ description: 'Flash sale start time in hotel local time (HH:mm)', example: '10:00' })
  @IsOptional()
  @IsString()
  flashSaleStartTime?: string;

  @ApiPropertyOptional({ description: 'Flash sale end time in hotel local time (HH:mm)', example: '14:00' })
  @IsOptional()
  @IsString()
  flashSaleEndTime?: string;

  @ApiPropertyOptional({ description: 'Updated conditions', type: () => PromotionConditionsDto })
  @IsOptional()
  @ValidateNested()
  @Type(() => PromotionConditionsDto)
  conditions?: PromotionConditionsDto;

  @ApiPropertyOptional({ description: 'Updated active status' })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ description: 'Updated auto-apply (tự động áp dụng, không cần mã)' })
  @IsOptional()
  @IsBoolean()
  isAutoApply?: boolean;

  @ApiPropertyOptional({ description: 'User ID performing the action (for audit log)' })
  @IsOptional()
  @IsString()
  performedBy?: string;

  @ApiPropertyOptional({ description: 'User name performing the action (for audit log)' })
  @IsOptional()
  @IsString()
  performedByName?: string;
}

/**
 * Delete promotion request
 */
export class DeletePromotionRequest {
  @ApiProperty({ description: 'Promotion ID to delete' })
  @IsUUID()
  id: string;

  @ApiProperty({ description: 'Tenant ID' })
  @IsUUID()
  tenantId: string;

  @ApiPropertyOptional({ description: 'Hotel ID — used to enforce ownership check' })
  @IsOptional()
  @IsUUID()
  hotelId?: string;

  @ApiPropertyOptional({ description: 'User ID performing the action (for audit log)' })
  @IsOptional()
  @IsString()
  performedBy?: string;

  @ApiPropertyOptional({ description: 'User name performing the action (for audit log)' })
  @IsOptional()
  @IsString()
  performedByName?: string;
}

/**
 * Validate promotion code request
 */
export class ValidatePromotionRequest {
  @ApiProperty({ description: 'Tenant ID' })
  @IsUUID()
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  @IsUUID()
  hotelId: string;

  @ApiProperty({ description: 'Promotion code to validate' })
  @IsString()
  promotionCode: string;

  @ApiProperty({ description: 'Room type ID for validation' })
  @IsUUID()
  roomTypeId: string;

  @ApiProperty({ description: 'Check-in date (YYYY-MM-DD)' })
  @IsDateString()
  checkIn: string;

  @ApiProperty({ description: 'Check-out date (YYYY-MM-DD)' })
  @IsDateString()
  checkOut: string;

  @ApiProperty({ description: 'Booking amount to apply promotion to' })
  @IsNumber()
  @Min(0)
  bookingAmount: number;

  @ApiPropertyOptional({ description: 'Chain tenant ID — when provided, allows chain-level promotions to be applied' })
  @IsOptional()
  @IsUUID()
  chainId?: string;

  @ApiPropertyOptional({ description: 'Customer ID — for per-customer usage limit check' })
  @IsOptional()
  @IsUUID()
  customerId?: string;

  @ApiPropertyOptional({ description: 'Total rooms in booking (for group discount minRooms check)' })
  @IsOptional()
  @IsNumber()
  @Min(1)
  totalRooms?: number;

  @ApiPropertyOptional({ description: 'Gói giá của phòng đang đặt (khuyến mãi giới hạn theo gói)' })
  @IsOptional()
  @IsUUID()
  ratePlanId?: string;

  @ApiPropertyOptional({ description: 'Booking source/sales channel for channel-scoped promotion validation', enum: SalesChannel })
  @IsOptional()
  @IsEnum(SalesChannel)
  source?: SalesChannel;
}

/**
 * Validate promotion response
 */
export class ValidatePromotionResponse {
  @ApiProperty({ description: 'Whether promotion is valid' })
  isValid: boolean;

  @ApiPropertyOptional({ description: 'Promotion ID if valid' })
  promotionId?: string;

  @ApiProperty({ description: 'Promotion code' })
  promoCode: string;

  @ApiPropertyOptional({ description: 'Discount type if valid', enum: ['PERCENTAGE', 'FIXED', 'FREE_NIGHT'] })
  discountType?: 'PERCENTAGE' | 'FIXED' | 'FREE_NIGHT';

  @ApiPropertyOptional({ description: 'Discount value if valid' })
  discountValue?: number;

  @ApiPropertyOptional({ description: 'Error code for i18n mapping (e.g., NOT_FOUND, EXPIRED, MIN_STAY)' })
  errorCode?: string;

  @ApiPropertyOptional({ description: 'Message explaining validation result' })
  message?: string;

  @ApiPropertyOptional({ description: 'Parameters for i18n interpolation (e.g., { min: 3 } for MIN_STAY)' })
  params?: Record<string, any>;

  @ApiPropertyOptional({ description: 'Applicable discount amount' })
  applicableAmount?: number;

  @ApiPropertyOptional({ description: 'Final amount after discount' })
  finalAmount?: number;
}

/**
 * Delete promotion response
 */
export class DeletePromotionResponse {
  @ApiProperty({ description: 'Whether deletion was successful' })
  success: boolean;

  @ApiPropertyOptional({ description: 'Message about deletion' })
  message?: string;
}

// ============================================================================
// USE / UNUSE / USAGE REQUEST TYPES
// ============================================================================

export class UsePromotionNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Promotion ID' })
  promotionId: string;

  @ApiProperty({ description: 'Booking ID that used this promotion' })
  bookingId: string;

  @ApiPropertyOptional({ description: 'Customer ID' })
  customerId?: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'Discount amount applied' })
  discountAmount: number;

  @ApiProperty({ description: 'Discount type (PERCENTAGE or FIXED)' })
  discountType: string;

  @ApiProperty({ description: 'Original amount before discount' })
  originalAmount: number;
}

export class UnusePromotionNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Promotion ID' })
  promotionId: string;

  @ApiProperty({ description: 'Booking ID to reverse usage for' })
  bookingId: string;
}

/** Đồng bộ lượt dùng khuyến mãi của một đơn theo những gì đang áp (gọi khi tạo, tính lại, huỷ đơn). */
export class SyncPromotionUsageNatsRequest {
  tenantId: string;
  hotelId: string;
  bookingId: string;
  customerId?: string;
  /** Tổng tiền phòng trước giảm */
  originalAmount: number;
  /** Rỗng = hoàn mọi lượt của đơn */
  applied: { promotionId: string; discountType: string; discountAmount: number }[];
}

export class GetPromotionUsageNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Promotion ID' })
  promotionId: string;

  @ApiPropertyOptional({ description: 'Page number', default: 1 })
  page?: number;

  @ApiPropertyOptional({ description: 'Items per page', default: 20 })
  limit?: number;
}

export class PromotionUsageDto {
  @ApiProperty({ description: 'Usage record ID' })
  id: string;

  @ApiProperty({ description: 'Promotion ID' })
  promotionId: string;

  @ApiProperty({ description: 'Booking ID' })
  bookingId: string;

  @ApiPropertyOptional({ description: 'Customer ID' })
  customerId?: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'Discount amount applied' })
  discountAmount: number;

  @ApiProperty({ description: 'Discount type' })
  discountType: string;

  @ApiProperty({ description: 'Original amount before discount' })
  originalAmount: number;

  @ApiProperty({ description: 'Usage status (ACTIVE or REVERSED)' })
  status: string;

  @ApiProperty({ description: 'When promotion was used' })
  usedAt: string;

  @ApiPropertyOptional({ description: 'When usage was reversed (if cancelled)' })
  reversedAt?: string;
}

// ============================================================================
// NATS Response Type Definitions
// ============================================================================

export type GetPromotionsNatsResponse = NatsResponse<PromotionsPaginatedResponseDto>;
export type GetPromotionByIdNatsResponse = NatsResponse<PromotionDto>;
export type CreatePromotionNatsResponse = NatsResponse<PromotionDto>;
export type UpdatePromotionNatsResponse = NatsResponse<PromotionDto>;
export type DeletePromotionNatsResponse = NatsResponse<DeletePromotionResponse>;
export type ValidatePromotionNatsResponse = NatsResponse<ValidatePromotionResponse>;
export type UsePromotionNatsResponse = NatsResponse<{ promotionId: string; currentUses: number; maxUses: number; isActive: boolean }>;
export type UnusePromotionNatsResponse = NatsResponse<{ promotionId: string; currentUses: number; isActive: boolean }>;
export type GetPromotionUsageNatsResponse = NatsResponse<{ data: PromotionUsageDto[]; total: number }>;

// ============================================================================
// ANALYTICS
// ============================================================================

export class GetPromotionAnalyticsNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  @IsUUID()
  tenantId: string;

  @ApiPropertyOptional({ description: 'Hotel ID' })
  @IsOptional()
  @IsUUID()
  hotelId?: string;

  @ApiPropertyOptional({ description: 'Date from (ISO)' })
  @IsOptional()
  @IsString()
  dateFrom?: string;

  @ApiPropertyOptional({ description: 'Date to (ISO)' })
  @IsOptional()
  @IsString()
  dateTo?: string;

  @ApiPropertyOptional({ description: 'Filter by promotion ID' })
  @IsOptional()
  @IsUUID()
  promotionId?: string;
}

export class PromotionAnalyticsTopItem {
  @ApiProperty() promotionId: string;
  @ApiProperty() code: string;
  @ApiProperty() name: string;
  @ApiProperty() usages: number;
  @ApiProperty() totalDiscount: number;
}

export class PromotionAnalyticsDto {
  @ApiProperty() totalUsages: number;
  @ApiProperty() totalDiscount: number;
  @ApiProperty() totalBookings: number;
  @ApiProperty({ type: [PromotionAnalyticsTopItem] }) topPromotions: PromotionAnalyticsTopItem[];
}

export type GetPromotionAnalyticsNatsResponse = NatsResponse<PromotionAnalyticsDto>;

// ============================================================================
// Legacy exports for backward compatibility
// ============================================================================
export type GetPromotionsRequest_Legacy = GetPromotionsRequest;
export type GetPromotionsResponse = PromotionsPaginatedResponseDto;
