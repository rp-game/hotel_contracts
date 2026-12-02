/**
 * Update Booking NATS Contract
 *
 * NATS Pattern: booking.update
 * Handler: booking-service
 * Called by: api-gateway
 * Used by: calendar page to edit booking details
 */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsNumber, IsUUID, IsArray, ValidateNested, Matches, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { NatsResponse } from '../../common/nats-response.interface';
import { BackdateReasonCategory, BookingStatus } from '../enums/booking.enum';

/**
 * Room details in booking (for update response)
 */
export interface UpdatedBookingRoom {
  /**
   * Room ID
   */
  id: string;

  /**
   * Room number
   */
  roomNumber: string;

  /**
   * Room type ID
   */
  roomTypeId: string;

  /**
   * Room type name
   */
  roomTypeName: string;

  /**
   * Check-in date
   */
  checkInDate: string;

  /**
   * Check-out date
   */
  checkOutDate: string;

  /**
   * Price per night
   */
  pricePerNight: number;

  /**
   * Total price
   */
  totalPrice: number;
}

/**
 * Room item for price override in UpdateBookingDto
 */
export class UpdateBookingRoomDto {
  @ApiPropertyOptional({ description: 'Booking room ID (preferred identifier)', example: 'uuid' })
  @IsOptional()
  @IsUUID()
  bookingRoomId?: string;

  @ApiPropertyOptional({ description: 'Room type ID (fallback if bookingRoomId not provided)', example: 'uuid' })
  @IsOptional()
  @IsUUID()
  roomTypeId?: string;

  @ApiPropertyOptional({ description: 'Override price per unit (ADR — average of perNightOverrideRates if provided)', type: 'number', example: 500000 })
  @IsOptional()
  @IsNumber()
  priceOverride?: number;

  @ApiPropertyOptional({ description: 'Per-night price override (net, one value per night in stay order)', type: [Number], example: [500000, 600000, 500000] })
  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  perNightOverrideRates?: number[];

  @ApiPropertyOptional({ description: 'Per-room check-in date override (YYYY-MM-DD). Only applied when room not yet checked in.', example: '2024-05-27' })
  @IsOptional()
  @IsString()
  checkInDate?: string;

  @ApiPropertyOptional({ description: 'Per-room check-out date override (YYYY-MM-DD).', example: '2024-05-30' })
  @IsOptional()
  @IsString()
  checkOutDate?: string;

  @ApiPropertyOptional({ description: 'Giờ check-in dự kiến/đã duyệt cho phòng này, bare "HH:mm" (KHÔNG phải ISO). Backend tự convert theo timezone khách sạn.', example: '15:00' })
  @IsOptional()
  @Matches(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/, { message: 'estimatedCheckInTime must be in HH:mm format' })
  estimatedCheckInTime?: string;

  @ApiPropertyOptional({ description: 'Giờ check-out dự kiến/đã duyệt (late-checkout) cho phòng này, bare "HH:mm".', example: '15:00' })
  @IsOptional()
  @Matches(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/, { message: 'estimatedCheckOutTime must be in HH:mm format' })
  estimatedCheckOutTime?: string;

  @ApiPropertyOptional({ description: 'Giờ bắt đầu khung giờ HOURLY của riêng phòng này, bare "HH:mm". Chỉ áp dụng booking theo giờ. endTime <= startTime nghĩa là qua đêm (checkOutDate +1).', example: '14:00' })
  @IsOptional()
  @Matches(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/, { message: 'startTime must be in HH:mm format' })
  startTime?: string;

  @ApiPropertyOptional({ description: 'Giờ kết thúc khung giờ HOURLY của riêng phòng này, bare "HH:mm". Chỉ áp dụng booking theo giờ.', example: '17:00' })
  @IsOptional()
  @Matches(/^([0-1][0-9]|2[0-3]):[0-5][0-9]$/, { message: 'endTime must be in HH:mm format' })
  endTime?: string;

  @ApiPropertyOptional({ description: 'Phí check-in sớm (VND, gross) của riêng phòng này.', example: 200000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  earlyCheckInFee?: number;

  @ApiPropertyOptional({ description: 'Phí check-out muộn (VND, gross) của riêng phòng này.', example: 200000 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  lateCheckOutFee?: number;
}

/**
 * Unified UpdateBookingDto for both NATS and REST
 * Single source of truth for booking update operations
 * Used as request DTO for API Gateway and NATS request for booking-service
 *
 * All fields optional at contract level - let consumers (controller, handler) add validation
 *
 * @pattern booking.update
 * @handler booking-service
 * @caller api-gateway
 */
export class UpdateBookingDto {
  /**
   * Tenant ID (multi-tenant isolation)
   */
  @ApiPropertyOptional({
    description: 'Tenant ID (multi-tenant isolation)',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  @IsOptional()
  @IsString()
  @IsUUID()
  tenantId?: string;

  /**
   * Hotel ID
   */
  @ApiPropertyOptional({
    description: 'Hotel ID',
    example: 'htl-001',
  })
  @IsOptional()
  @IsString()
  hotelId?: string;

  /**
   * Booking ID to update
   */
  @ApiPropertyOptional({
    description: 'Booking ID to update',
    example: 'bk-001',
  })
  @IsOptional()
  @IsString()
  bookingId?: string;

  /**
   * Guest first name
   */
  @ApiPropertyOptional({
    description: 'Guest first name',
    example: 'John',
  })
  @IsOptional()
  @IsString()
  guestName?: string;

  /**
   * Guest email
   */
  @ApiPropertyOptional({
    description: 'Guest email address',
    example: 'john@example.com',
  })
  @IsOptional()
  @IsString()
  guestEmail?: string;

  /**
   * Guest phone number
   */
  @ApiPropertyOptional({
    description: 'Guest phone number',
    example: '+1234567890',
  })
  @IsOptional()
  @IsString()
  phoneNumber?: string;

  /**
   * New check-in date (YYYY-MM-DD)
   */
  @ApiPropertyOptional({
    description: 'New check-in date (YYYY-MM-DD)',
    example: '2024-02-15',
  })
  @IsOptional()
  @IsString()
  checkInDate?: string;

  /**
   * New check-out date (YYYY-MM-DD)
   */
  @ApiPropertyOptional({
    description: 'New check-out date (YYYY-MM-DD)',
    example: '2024-02-17',
  })
  @IsOptional()
  @IsString()
  checkOutDate?: string;

  /**
   * Room ID to assign
   */
  @ApiPropertyOptional({
    description: 'Room ID to assign',
    example: 'room-001',
  })
  @IsOptional()
  @IsString()
  roomId?: string;

  /**
   * Number of adults
   */
  @ApiPropertyOptional({
    description: 'Number of adults',
    type: 'number',
    example: 2,
  })
  @IsOptional()
  @IsNumber()
  adultCount?: number;

  /**
   * Number of children
   */
  @ApiPropertyOptional({
    description: 'Number of children',
    type: 'number',
    example: 1,
  })
  @IsOptional()
  @IsNumber()
  childCount?: number;

  /**
   * Special requests from guest
   */
  @ApiPropertyOptional({
    description: 'Special requests from guest',
    example: 'Early check-in requested',
  })
  @IsOptional()
  @IsString()
  specialRequests?: string;

  /**
   * Internal notes about the booking
   */
  @ApiPropertyOptional({
    description: 'Internal notes about the booking',
    example: 'VIP guest - ensure room upgrade',
  })
  @IsOptional()
  @IsString()
  notes?: string;

  /**
   * New booking status
   */
  @ApiPropertyOptional({
    description: 'New booking status',
    enum: BookingStatus,
    example: 'CONFIRMED',
  })
  @IsOptional()
  @IsEnum(BookingStatus)
  status?: BookingStatus;

  /**
   * BL-223: phí hủy nhập lúc huỷ (chỉ dùng khi status = CANCELLED). Số tiền trước hoặc sau VAT
   * theo cấu hình giá nhập của khách sạn. Không gửi = không phí.
   */
  @ApiPropertyOptional({
    description: 'Phí hủy nhập lúc huỷ booking (chỉ khi status=CANCELLED). Trước/sau VAT theo cấu hình khách sạn. Không gửi = không phí.',
    type: 'number',
    minimum: 0,
    example: 500000,
  })
  @IsOptional()
  @IsNumber()
  @Min(0)
  cancellationFeeAmount?: number;

  /**
   * User ID who made the update
   */
  @ApiPropertyOptional({
    description: 'User ID who made the update',
    example: '550e8400-e29b-41d4-a716-446655440002',
  })
  @IsOptional()
  @IsString()
  @IsUUID()
  updatedBy?: string;

  /**
   * Travel Agent ID
   */
  @ApiPropertyOptional({
    description: 'Travel Agent ID',
    example: '550e8400-e29b-41d4-a716-446655440003',
  })
  @IsOptional()
  @IsUUID()
  travelAgentId?: string;

  /**
   * Agent reference code from travel agent
   */
  @ApiPropertyOptional({
    description: 'Agent reference code from travel agent',
    example: 'REF-2026-001',
  })
  @IsOptional()
  @IsString()
  agentReference?: string;

  /**
   * Additional metadata
   */
  @ApiPropertyOptional({
    description: 'Additional metadata',
    type: 'object',
    additionalProperties: true,
  })
  @IsOptional()
  metadata?: Record<string, any>;

  @ApiPropertyOptional({ description: 'Request VAT invoice on checkout' })
  @IsOptional()
  requestInvoice?: boolean;

  @ApiPropertyOptional({ description: 'Early check-in fee (net/pre-tax)', type: 'number' })
  @IsOptional()
  @IsNumber()
  earlyCheckInFee?: number;

  @ApiPropertyOptional({ description: 'Early check-in fee gross (post-tax)', type: 'number' })
  @IsOptional()
  @IsNumber()
  earlyCheckInFeeGross?: number;

  @ApiPropertyOptional({ description: 'VAT rate applied to early check-in fee', type: 'number' })
  @IsOptional()
  @IsNumber()
  earlyCheckInFeeVatRate?: number;

  @ApiPropertyOptional({ description: 'Service charge rate applied to early check-in fee', type: 'number' })
  @IsOptional()
  @IsNumber()
  earlyCheckInFeeServiceChargeRate?: number;

  @ApiPropertyOptional({ description: 'Late check-out fee (net/pre-tax)', type: 'number' })
  @IsOptional()
  @IsNumber()
  lateCheckOutFee?: number;

  @ApiPropertyOptional({ description: 'Late check-out fee gross (post-tax)', type: 'number' })
  @IsOptional()
  @IsNumber()
  lateCheckOutFeeGross?: number;

  @ApiPropertyOptional({ description: 'VAT rate applied to late check-out fee', type: 'number' })
  @IsOptional()
  @IsNumber()
  lateCheckOutFeeVatRate?: number;

  @ApiPropertyOptional({ description: 'Service charge rate applied to late check-out fee', type: 'number' })
  @IsOptional()
  @IsNumber()
  lateCheckOutFeeServiceChargeRate?: number;

  /**
   * Pricing mode when dates change:
   * - 'keep_rate_plan': recalculate using original rate plan (default)
   * - 'custom_rate_plan': use a different rate plan for new dates
   */
  @ApiPropertyOptional({
    description: 'Pricing recalculation mode when dates change',
    enum: ['keep_rate_plan', 'custom_rate_plan'],
    example: 'keep_rate_plan',
  })
  @IsOptional()
  @IsString()
  pricingMode?: 'keep_rate_plan' | 'custom_rate_plan';

  /**
   * Rate plan ID to use when pricingMode = 'custom_rate_plan'
   */
  @ApiPropertyOptional({
    description: 'Rate plan ID for custom pricing (when pricingMode = custom_rate_plan)',
    example: '550e8400-e29b-41d4-a716-446655440010',
  })
  @IsOptional()
  @IsUUID()
  newRatePlanId?: string;

  /**
   * Whether to keep applying original promotion to new dates
   */
  @ApiPropertyOptional({
    description: 'Keep original promotion applied to new dates',
    example: false,
  })
  @IsOptional()
  keepPromotion?: boolean;

  /**
   * Backdate check-in reason — required when newCheckIn < oldCheckIn AND daysBack > 1.
   * Gateway forwards from request body; service enforces window theo userRoles.
   */
  @ApiPropertyOptional({
    description: 'Lý do backdate check-in (required khi đổi checkInDate lùi > 1 ngày)',
    enum: BackdateReasonCategory,
  })
  @IsOptional()
  @IsEnum(BackdateReasonCategory)
  backdateReasonCategory?: BackdateReasonCategory;

  @ApiPropertyOptional({ description: 'Ghi chú thêm cho backdate' })
  @IsOptional()
  @IsString()
  backdateReasonNote?: string;

  @ApiPropertyOptional({
    description: 'Roles của user gọi API (gateway pass từ JWT để compute backdate window)',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  userRoles?: string[];

  /**
   * Full-backdate payment: khi user backdate cả check_in + check_out trên CHECKED_IN
   * booking (case ezCloud backfill), có thể đính kèm 1 payment record để record
   * khoản đã thu từ khách. Backend sẽ tạo BookingPayment + update paid_amount.
   * Số tiền default = remaining balance (frontend tính sẵn).
   */
  @ApiPropertyOptional({
    description: 'Amount paid kèm full-backdate (tạo BookingPayment record)',
    minimum: 0,
  })
  @IsOptional()
  @IsNumber()
  backdatePaymentAmount?: number;

  @ApiPropertyOptional({
    description: 'Payment method cho full-backdate payment (CASH/CREDIT_CARD/BANK_TRANSFER/...)',
  })
  @IsOptional()
  @IsString()
  backdatePaymentMethod?: string;

  @ApiPropertyOptional({
    description: 'User confirm backdate check-in. Khi true + booking PENDING/CONFIRMED, ' +
      'BE sẽ transition CHECKED_IN với actual_check_in_time=now.',
  })
  @IsOptional()
  confirmBackdateCheckIn?: boolean;

  @ApiPropertyOptional({
    description: 'User confirm backdate check-out. Khi true + booking CHECKED_IN, ' +
      'BE sẽ transition CHECKED_OUT với actual_check_out_time=now + tạo payment record (nếu backdatePaymentAmount > 0).',
  })
  @IsOptional()
  confirmBackdateCheckOut?: boolean;

  /**
   * Room price overrides — allows updating pricePerUnit for existing booking rooms
   */
  @ApiPropertyOptional({
    description: 'Room price overrides (requires OVERRIDE_PRICE role)',
    type: () => [UpdateBookingRoomDto],
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateBookingRoomDto)
  rooms?: UpdateBookingRoomDto[];

  /**
   * Display name of the user who performed the override (for audit trail)
   */
  @ApiPropertyOptional({ description: 'Display name of user who performed price override', example: 'Giang Sazi' })
  @IsOptional()
  @IsString()
  overriddenByName?: string;

  /**
   * User confirm áp dụng giá mới khi đổi ngày riêng từng phòng (rooms[].checkInDate/
   * checkOutDate) trên booking ĐÃ CÓ paidAmount > 0 (PAID/PARTIALLY_PAID). Nếu chưa
   * true và giá thay đổi, BE trả requiresPriceConfirmation=true kèm giá cũ/mới thay vì
   * áp thẳng — tránh âm thầm đổi tổng tiền của booking đã thu tiền.
   */
  @ApiPropertyOptional({
    description: 'User confirm áp giá mới khi đổi ngày riêng từng phòng trên booking đã thanh toán',
  })
  @IsOptional()
  confirmPriceChange?: boolean;
}

/**
 * NATS response containing updated booking
 */
export interface UpdateBookingResponse {
  /**
   * Booking ID
   */
  id: string;

  /**
   * Booking code
   */
  bookingCode: string;

  /**
   * Current booking status
   */
  status: BookingStatus;

  /**
   * Check-in date
   */
  checkInDate: string;

  /**
   * Check-out date
   */
  checkOutDate: string;

  /**
   * Guest name
   */
  guestName: string;

  /**
   * Guest email
   */
  guestEmail?: string;

  /**
   * Guest phone
   */
  phoneNumber?: string;

  /**
   * Total booking amount
   */
  totalAmount: number;

  /**
   * Amount paid
   */
  paidAmount: number;

  /**
   * Outstanding balance
   */
  balance: number;

  /**
   * Rooms in booking
   */
  rooms: UpdatedBookingRoom[];

  /**
   * Number of adults
   */
  adultCount: number;

  /**
   * Number of children
   */
  childCount: number;

  /**
   * Special requests
   */
  specialRequests?: string;

  /**
   * Internal notes about the booking
   */
  notes?: string;

  /**
   * Last updated date
   */
  updatedAt: string;

  /**
   * User who updated
   */
  updatedBy: string;
}

/**
 * Backward compatibility alias
 */
export type UpdateBookingRequest = UpdateBookingDto;

/**
 * Full NATS response type for update booking
 */
export type UpdateBookingNatsResponse = NatsResponse<UpdateBookingResponse>;


/**
 * NATS Pattern: booking.modify
 * Generic modification request — modificationData is an open record
 */
export interface ModifyBookingNatsRequest {
  id: string;
  modificationData: Record<string, unknown>;
  tenantId?: string;
  hotelId?: string;
}
