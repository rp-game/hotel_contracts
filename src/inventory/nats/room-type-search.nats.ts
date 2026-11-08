/**
 * Room Type Search NATS Contract
 *
 * Pattern: inventory.room-types.search
 *
 * Returns room types with availability count + rate plans + pricing
 * for a given booking type and time range.
 *
 * Handler: inventory-service
 * Called by: api-gateway, frontend-facing services
 */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsUUID,
  IsOptional,
  IsArray,
  IsNumber,
  IsEnum,
  IsInt,
  Min,
  ValidateIf,
} from 'class-validator';
import { NatsResponse, SalesChannel } from '../../common';
import { RateTaxBreakdown } from '../../pricing/types/rates-core.types';

export enum SearchBookingType {
  OVERNIGHT = 'OVERNIGHT',
  HOURLY = 'HOURLY',
  DAY_USE = 'DAY_USE',
}

// ============================================================================
// REQUEST
// ============================================================================

export class SearchRoomTypesRequest {
  @ApiProperty({ description: 'Tenant ID', example: 'uuid' })
  @IsUUID()
  tenantId: string;

  @ApiPropertyOptional({ description: 'Hotel ID (single hotel search)', example: 'uuid' })
  @IsOptional()
  @ValidateIf((o) => o.hotelId !== undefined && o.hotelId !== '')
  @IsUUID()
  hotelId?: string;

  @ApiPropertyOptional({
    description: 'Hotel IDs (multi-hotel / chain search)',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsUUID('4', { each: true })
  hotelIds?: string[];

  @ApiProperty({
    description: 'Booking type',
    enum: SearchBookingType,
    example: SearchBookingType.OVERNIGHT,
  })
  @IsEnum(SearchBookingType)
  bookingType: SearchBookingType;

  // --- OVERNIGHT ---
  @ApiPropertyOptional({
    description: 'Check-in date (OVERNIGHT). Format: YYYY-MM-DD',
    example: '2026-03-10',
  })
  @IsOptional()
  @IsString()
  startDate?: string;

  @ApiPropertyOptional({
    description: 'Check-out date (OVERNIGHT). Format: YYYY-MM-DD',
    example: '2026-03-12',
  })
  @IsOptional()
  @IsString()
  endDate?: string;

  // --- HOURLY / DAY_USE ---
  @ApiPropertyOptional({
    description: 'Date for hourly/day-use booking. Format: YYYY-MM-DD',
    example: '2026-03-10',
  })
  @IsOptional()
  @IsString()
  date?: string;

  @ApiPropertyOptional({
    description: 'Start time for hourly/day-use. Format: HH:mm',
    example: '09:00',
  })
  @IsOptional()
  @IsString()
  startTime?: string;

  @ApiPropertyOptional({
    description: 'End time for hourly/day-use. Format: HH:mm',
    example: '13:00',
  })
  @IsOptional()
  @IsString()
  endTime?: string;

  // --- FILTERS ---
  @ApiPropertyOptional({
    description: 'Minimum room capacity (number of guests)',
    example: 2,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  capacity?: number;

  @ApiPropertyOptional({
    description: 'Required amenities filter',
    example: ['WiFi', 'Air Conditioning'],
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  amenities?: string[];

  // --- PAGINATION ---
  @ApiPropertyOptional({ description: 'Page number (1-based)', example: 1, default: 1 })
  @IsOptional()
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ description: 'Items per page', example: 20, default: 20 })
  @IsOptional()
  @IsInt()
  @Min(1)
  limit?: number;

  @ApiPropertyOptional({
    description: 'Chỉ trả room type public trên channel này (vd WEBSITE cho webshop listing). Không truyền = không lọc theo channel (dùng cho luồng đặt phòng thật, không chặn nhầm khả năng đặt).',
    enum: SalesChannel,
  })
  @IsOptional()
  @IsEnum(SalesChannel)
  channel?: SalesChannel;
}

// ============================================================================
// RESPONSE — nested types
// ============================================================================

export class PriceBreakdownDto {
  @ApiProperty({ description: 'Base amount before adjustments', example: 1000000 })
  baseAmount: number;

  @ApiProperty({ description: 'Seasonal adjustment (+/-)', example: 50000 })
  seasonalAdjustment: number;

  @ApiProperty({ description: 'Occupancy-based adjustment (+/-)', example: 0 })
  occupancyAdjustment: number;

  @ApiProperty({ description: 'Length-of-stay discount (-)', example: -50000 })
  lengthOfStayDiscount: number;

  @ApiProperty({ description: 'Promotion/promo code discount (-)', example: 0 })
  promotionDiscount: number;

  @ApiProperty({ description: 'Total tax amount (service charge + VAT)', example: 100000 })
  taxes: number;

  @ApiPropertyOptional({ description: 'Tax breakdown by type (service charge, VAT)', type: RateTaxBreakdown })
  taxBreakdown?: RateTaxBreakdown;

  @ApiPropertyOptional({ description: 'Gross amount including tax (totalPrice + taxes)', example: 2300000 })
  grossAmount?: number;

  @ApiPropertyOptional({ description: 'Per-night net rates (authoritative array — sum = total net)', type: [Number] })
  perNightRates?: number[];
}

export class CancellationPolicySummaryDto {
  @ApiProperty({
    description: 'Policy type',
    enum: ['FREE_CANCELLATION', 'PARTIAL_REFUND', 'NON_REFUNDABLE'],
    example: 'FREE_CANCELLATION',
  })
  type: string;

  @ApiPropertyOptional({
    description: 'Hours before check-in deadline for free cancellation',
    example: 24,
  })
  deadlineHours?: number;

  @ApiPropertyOptional({
    description: 'Penalty percentage after deadline',
    example: 50,
  })
  penaltyPercent?: number;

  @ApiPropertyOptional({ description: 'Human-readable description' })
  description?: string;
}

export class RatePlanPricingDetail {
  @ApiProperty({ description: 'Rate plan ID', example: 'uuid' })
  ratePlanId: string;

  @ApiProperty({ description: 'Rate plan name', example: 'Best Available Rate' })
  ratePlanName: string;

  @ApiProperty({
    description: 'Meal plan included',
    example: 'BREAKFAST',
    nullable: true,
  })
  mealPlan: string | null;

  @ApiProperty({
    description: 'Payment type',
    example: 'PAY_NOW',
    nullable: true,
  })
  paymentType: string | null;

  @ApiPropertyOptional({
    description: 'Deposit percentage (when paymentType = DEPOSIT_REQUIRED)',
    example: 50,
  })
  depositPercent?: number | null;

  @ApiProperty({
    description: 'Cancellation policy',
    type: CancellationPolicySummaryDto,
    nullable: true,
  })
  cancellationPolicy: CancellationPolicySummaryDto | null;

  @ApiProperty({
    description: 'Price per unit (per night for OVERNIGHT, per hour for HOURLY)',
    example: 1100000,
  })
  pricePerUnit: number;

  @ApiProperty({ description: 'Total price for the booking (net, before tax)', example: 2200000 })
  totalPrice: number;

  @ApiPropertyOptional({ description: 'Tax amount (service charge + VAT)', example: 295240 })
  taxAmount?: number;

  @ApiPropertyOptional({ description: 'Gross amount (totalPrice + taxAmount)', example: 2495240 })
  grossAmount?: number;

  @ApiProperty({
    description: 'Number of units (nights for OVERNIGHT, hours for HOURLY)',
    example: 2,
  })
  numberOfUnits: number;

  @ApiProperty({
    description: 'Detailed price breakdown',
    type: PriceBreakdownDto,
  })
  breakdown: PriceBreakdownDto;
}

export class RoomTypeSearchResult {
  @ApiProperty({ description: 'Room type ID', example: 'uuid' })
  id: string;

  @ApiPropertyOptional({ description: 'Hotel ID (populated in multi-hotel search)' })
  hotelId?: string;

  @ApiPropertyOptional({ description: 'Hotel name (populated in multi-hotel search)' })
  hotelName?: string;

  @ApiPropertyOptional({ description: 'Hotel city (populated in multi-hotel search)' })
  hotelCity?: string;

  @ApiPropertyOptional({ description: 'Hotel address (populated in multi-hotel search)' })
  hotelAddress?: string;

  @ApiPropertyOptional({ description: 'Hotel slug (URL-friendly, dùng làm anchor #slug trên storefront)' })
  hotelSlug?: string;

  @ApiProperty({ description: 'Room type name', example: 'Deluxe Room' })
  name: string;

  @ApiPropertyOptional({ description: 'Room type description' })
  description: string | null;

  @ApiProperty({ description: 'Maximum guest capacity', example: 2 })
  capacity: number;

  @ApiProperty({ description: 'Number of beds', example: 1 })
  numberOfBeds: number;

  @ApiProperty({
    description: 'List of amenities',
    type: [String],
    example: ['WiFi', 'Air Conditioning', 'Mini Bar'],
  })
  amenities: string[];

  @ApiProperty({
    description: 'Room type images (URLs)',
    type: [String],
  })
  images: string[];

  @ApiProperty({
    description: 'Base price per night (fallback when no rate plans)',
    example: 1000000,
  })
  basePrice: number;

  @ApiPropertyOptional({ description: 'Base price total for stay (basePrice × units)' })
  basePriceTotal?: number;

  @ApiPropertyOptional({ description: 'Tax on base price total' })
  basePriceTaxAmount?: number;

  @ApiPropertyOptional({ description: 'Base price gross (basePriceTotal + tax)' })
  basePriceGrossAmount?: number;

  @ApiPropertyOptional({ description: 'Giá hiển thị (WEBSITE rate plan rẻ nhất, đã gồm auto-promo + thuế, /đêm). Luôn set.', example: 1100000 })
  displayPriceGross?: number;

  @ApiPropertyOptional({ description: 'Giá trước auto-promo (đã thuế, /đêm) — chỉ set khi có giảm, để hiển thị gạch giá.', example: 1200000 })
  originalPriceGross?: number;

  @ApiPropertyOptional({
    description: 'Number of rooms available for the requested time range. Bỏ trống khi không đếm được (lỗi) — caller KHÔNG được hiểu là hết phòng.',
    example: 3,
  })
  availableCount?: number;

  @ApiProperty({
    description: 'List of applicable rate plans with pricing',
    type: [RatePlanPricingDetail],
  })
  ratePlans: RatePlanPricingDetail[];
}

export class SearchRoomTypesResponse {
  @ApiProperty({
    description: 'List of room types with availability and rate plans',
    type: [RoomTypeSearchResult],
  })
  roomTypes: RoomTypeSearchResult[];

  @ApiProperty({ description: 'Total number of room types matching filters', example: 5 })
  total: number;

  @ApiProperty({ description: 'Current page (1-based)', example: 1 })
  page: number;

  @ApiProperty({ description: 'Items per page', example: 20 })
  limit: number;
}

export type SearchRoomTypesNatsResponse = NatsResponse<SearchRoomTypesResponse>;
