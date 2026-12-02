/**
 * Find Bookings NATS Contract
 *
 * NATS Pattern: booking.find_all
 * Handler: booking-service
 * Called by: api-gateway
 * Used by: dashboard bookings list with pagination and filtering
 */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NatsResponse } from '../../common/nats-response.interface';
import { BookingStatus } from '../enums/booking.enum';

/**
 * Booking summary for list operations
 * Contains essential fields for display without full booking details
 */
/**
 * Booking summary for list operations
 * Contains essential fields for display without full booking details
 */
export class RoomAssignmentSummaryDto {
  @ApiProperty({ type: String }) id!: string;
  @ApiProperty({ type: String }) roomNumber!: string;
  @ApiProperty({ type: String }) roomTypeName!: string;
}

export class BookingSummary {
  /**
   * Unique booking ID
   */
  @ApiProperty({ description: 'Unique booking ID' })
  id: string;

  /**
   * Human-readable booking code (e.g., BK2024123456)
   */
  @ApiProperty({ description: 'Human-readable booking code (e.g., BK2024123456)' })
  bookingCode: string;

  /**
   * Booking status (uppercase enum: PENDING, CONFIRMED, CHECKED_IN, CHECKED_OUT, CANCELLED, COMPLETED)
   */
  @ApiProperty({ 
    description: 'Booking status',
    enum: ['PENDING', 'CONFIRMED', 'CHECKED_IN', 'DEPARTED', 'CHECKED_OUT', 'CANCELLED', 'COMPLETED']
  })
  status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'DEPARTED' | 'CHECKED_OUT' | 'CANCELLED' | 'COMPLETED';

  /**
   * Booking source (WEBSITE, OTA, PHONE, etc.)
   */
  @ApiProperty({ description: 'Booking source (WEBSITE, OTA, PHONE, etc.)' })
  source: string;

  @ApiPropertyOptional({ description: 'Phân khúc thị trường (market segment)' })
  marketSegment?: string | null;

  /**
   * Payment status (enum)
   */
  @ApiProperty({ 
    description: 'Payment status',
    enum: ['PENDING', 'PARTIAL', 'COMPLETED', 'FAILED', 'CANCELLED', 'REFUNDED']
  })
  paymentStatus: 'PENDING' | 'PARTIAL' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED';

  /**
   * Check-in date (YYYY-MM-DD)
   */
  @ApiProperty({ description: 'Check-in date (YYYY-MM-DD)' })
  checkInDate: string;

  /**
   * Check-out date (YYYY-MM-DD)
   */
  @ApiProperty({ description: 'Check-out date (YYYY-MM-DD)' })
  checkOutDate: string;

  /**
   * Total booking amount
   */
  @ApiProperty({ description: 'Total booking amount' })
  totalAmount: number;

  /**
   * Amount already paid
   */
  @ApiProperty({ description: 'Amount already paid' })
  paidAmount: number;

  /**
   * Tax amount (service charge + VAT)
   */
  @ApiPropertyOptional({ description: 'Tax amount (service charge + VAT)' })
  taxAmount?: number;

  /**
   * Gross amount (totalAmount + taxAmount)
   */
  @ApiPropertyOptional({ description: 'Gross amount (totalAmount + taxAmount)' })
  grossAmount?: number;

  /**
   * Required deposit amount
   */
  @ApiPropertyOptional({ description: 'Required deposit (when rate plan requires DEPOSIT_REQUIRED)' })
  requiredDeposit?: number | null;

  /**
   * Outstanding balance (grossAmount - paidAmount)
   */
  @ApiProperty({ description: 'Outstanding balance (grossAmount - paidAmount)' })
  balance: number;

  /**
   * Guest full name
   */
  @ApiProperty({ description: 'Guest full name' })
  guestName: string;

  /**
   * Guest email (optional)
   */
  @ApiProperty({ description: 'Guest email (optional)', required: false })
  guestEmail?: string;

  /**
   * Guest phone (optional)
   */
  @ApiProperty({ description: 'Guest phone (optional)', required: false })
  guestPhone?: string;

  /**
   * Number of rooms in booking
   */
  @ApiProperty({ description: 'Number of rooms in booking' })
  roomCount: number;

  /**
   * Number of adults
   */
  @ApiProperty({ description: 'Number of adults' })
  adultCount: number;

  /**
   * Number of children
   */
  @ApiProperty({ description: 'Number of children' })
  childCount: number;

  /**
   * Booking creation date
   */
  @ApiProperty({ description: 'Booking creation date' })
  createdAt: string;

  /**
   * User ID who created booking
   */
  @ApiProperty({ description: 'User ID who created booking', required: false })
  createdBy?: string;

  /**
   * Room assignments
   */
  @ApiPropertyOptional({ description: 'Room assignments', type: [RoomAssignmentSummaryDto] })
  rooms?: RoomAssignmentSummaryDto[];

  /**
   * Tenant ID (multi-tenant isolation)
   */
  @ApiProperty({ description: 'Tenant ID (multi-tenant isolation)' })
  tenantId: string;

  /**
   * Hotel ID (property reference)
   */
  @ApiProperty({ description: 'Hotel ID (property reference)' })
  hotelId: string;

  /**
   * Guest ID reference
   */
  @ApiProperty({ description: 'Guest ID reference' })
  guestId: string;

  /**
   * Room type ID for this booking
   */
  @ApiProperty({ description: 'Room type ID for this booking' })
  roomTypeId: string;

  /**
   * Assigned room ID (null if unassigned)
   */
  @ApiProperty({ type: String, nullable: true, description: 'Assigned room ID (null if unassigned)', required: false })
  roomId: string | null;

  /**
   * Assigned room number (null if unassigned)
   */
  @ApiProperty({ type: String, nullable: true, description: 'Assigned room number (null if unassigned)', required: false })
  roomNumber: string | null;

  /**
   * Room assignment status (ASSIGNED, PENDING, UNASSIGNED)
   * CRITICAL: Indicates if room has been assigned or is pending
   */
  @ApiProperty({ description: 'Room assignment status (ASSIGNED, PENDING, UNASSIGNED)' })
  assignmentStatus: string;

  /**
   * Booking type (OVERNIGHT, HOURLY)
   */
  @ApiProperty({ description: 'Booking type (OVERNIGHT, HOURLY)' })
  bookingType: string;

  /**
   * Start time for hourly bookings (HH:mm format)
   */
  @ApiProperty({ description: 'Start time for hourly bookings (HH:mm format)', required: false })
  startTime?: string;

  /**
   * End time for hourly bookings (HH:mm format)
   */
  @ApiProperty({ description: 'End time for hourly bookings (HH:mm format)', required: false })
  endTime?: string;

  /**
   * Last update timestamp
   */
  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: string;

  /**
   * User ID who last updated booking
   */
  @ApiProperty({ description: 'User ID who last updated booking', required: false })
  updatedBy?: string;

  /**
   * Guest special requests
   */
  @ApiProperty({ description: 'Guest special requests', required: false })
  specialRequests?: string;

  /**
   * Expected check-in time (ISO timestamp). Resolved by server: per-booking override → hotel default setting.
   * For hourly bookings uses startTime on checkInDate.
   */
  @ApiPropertyOptional({ type: String, description: 'Expected check-in datetime (ISO 8601)' })
  expectedCheckInTime?: string;

  /**
   * Expected check-out time (ISO timestamp). Resolved by server: per-booking override → hotel default setting.
   * For hourly bookings uses endTime on checkOutDate.
   */
  @ApiPropertyOptional({ type: String, description: 'Expected check-out datetime (ISO 8601)' })
  expectedCheckOutTime?: string;

  @ApiPropertyOptional({ description: 'Group block ID' })
  groupId?: string | null;

  @ApiPropertyOptional({ description: 'Group name' })
  groupName?: string | null;

  @ApiPropertyOptional({ description: 'Group block code' })
  groupBlockCode?: string | null;

  @ApiPropertyOptional({ description: 'Folio group ID (nếu booking thuộc folio gộp)', type: String, nullable: true, format: 'uuid' })
  folioGroupId?: string | null;

  @ApiPropertyOptional({ description: 'Travel Agent ID' })
  travelAgentId?: string | null;

  @ApiPropertyOptional({ description: 'Travel Agent name' })
  travelAgentName?: string | null;

  @ApiPropertyOptional({ description: 'Agent reference' })
  agentReference?: string | null;

  @ApiPropertyOptional({ description: 'OTA booking ID (mã đặt phòng trên OTA)' })
  otaBookingId?: string | null;

  @ApiPropertyOptional({ description: 'OTA name / reference (vd: booking.com)' })
  otaBookingReference?: string | null;
}

/**
 * NATS request to find/list bookings with filters and pagination
 */
export interface FindBookingsNatsRequest {
  /**
   * Tenant ID (multi-tenant isolation)
   */
  tenantId: string;

  /**
   * Hotel ID (specific property)
   */
  hotelId: string;

  /**
   * Booking status filter (optional) — 1 giá trị hoặc mảng (service hỗ trợ IN)
   */
  status?: BookingStatus | BookingStatus[];

  /**
   * Booking source filter (WEBSITE, OTA, PHONE, etc.)
   */
  source?: string;

  /**
   * Payment status filter
   */
  paymentStatus?: 'PENDING' | 'PARTIAL' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED';

  /**
   * Guest ID filter (optional)
   */
  guestId?: string;

  /**
   * Customer ID filter (optional)
   */
  customerId?: string;

  /**
   * Guest name search (substring match)
   */
  guestName?: string;

  /**
   * Guest email search
   */
  guestEmail?: string;

  /**
   * Guest phone search
   */
  guestPhone?: string;

  /**
   * Convenience exact check-in date (YYYY-MM-DD)
   */
  checkInDate?: string;

  /**
   * Convenience exact check-out date (YYYY-MM-DD)
   */
  checkOutDate?: string;

  /**
   * Booking reference/code search
   */
  bookingReference?: string;

  /**
   * Full-text search across bookingCode, guestName, email, phone (OR condition, min 3 chars)
   */
  search?: string;

  /**
   * Check-in date start filter (YYYY-MM-DD)
   */
  checkInDateStart?: string;

  /**
   * Check-in date end filter (YYYY-MM-DD)
   */
  checkInDateEnd?: string;

  /**
   * Check-out date start filter (YYYY-MM-DD)
   */
  checkOutDateStart?: string;

  /**
   * Check-out date end filter (YYYY-MM-DD)
   */
  checkOutDateEnd?: string;

  /**
   * Lọc theo giờ NHẬN/TRẢ THỰC TẾ (per-room, ISO timestamptz) — báo cáo "đã đến/đã đi".
   */
  actualCheckInFrom?: string;
  actualCheckInTo?: string;
  actualCheckOutFrom?: string;
  actualCheckOutTo?: string;

  /**
   * Room type ID filter (optional)
   */
  roomTypeId?: string;

  /**
   * Room ID filter (optional) - filter by assigned room
   */
  roomId?: string;

  /**
   * Room assignment status filter (ASSIGNED, PENDING, UNASSIGNED)
   * CRITICAL: Enables filtering for unassigned bookings
   */
  assignmentStatus?: 'ASSIGNED' | 'PENDING' | 'UNASSIGNED';

  /**
   * Booking type filter (OVERNIGHT, HOURLY)
   */
  bookingType?: 'OVERNIGHT' | 'HOURLY';

  /**
   * Travel Agent ID filter
   */
  travelAgentId?: string;

  /**
   * Corporate Account ID filter
   */
  corporateId?: string;

  /**
   * BL-223: chỉ booking có phí hủy đã ghi (dùng cùng status=CANCELLED khi bấm nhãn "N booking huỷ có phí")
   */
  hasCancellationFee?: boolean;

  /**
   * Exact booking code filter
   */
  bookingCode?: string;

  /**
   * Room number filter
   */
  roomNumber?: string;

  /**
   * Payment transaction ID filter
   */
  paymentTransactionId?: string;

  /**
   * Chỉ lấy booking đang thuộc folio gộp (folio_group_id IS NOT NULL)
   */
  inFolioGroup?: boolean;

  /**
   * Pagination: page number (1-indexed, default: 1)
   */
  page?: number;

  /**
   * Pagination: items per page (default: 10, max: 100)
   */
  limit?: number;

  /**
   * Sort field (createdAt, checkInDate, checkOutDate, guestName, bookingCode, status)
   */
  sortBy?: string;

  /**
   * Sort order (ASC or DESC)
   */
  sortOrder?: 'ASC' | 'DESC';
}

/**
 * Bookings list response - shared between NATS and REST API
 * Used by:
 * - NATS pattern: booking.find_all (booking-service handler response)
 * - REST API: GET /bookings (api-gateway controller response)
 */
export class BookingListResponseDto {
  /**
   * Array of booking summaries
   */
  @ApiProperty({
    description: 'Array of booking summaries',
    type: [BookingSummary]
  })
  bookings: BookingSummary[];

  /**
   * Total number of bookings matching filters
   */
  @ApiProperty({
    description: 'Total number of bookings matching filters',
    example: 100
  })
  total: number;

  /**
   * Current page number (1-indexed)
   */
  @ApiProperty({
    description: 'Current page number (1-indexed)',
    example: 1
  })
  page: number;

  /**
   * Number of items per page
   */
  @ApiProperty({
    description: 'Number of items per page',
    example: 10
  })
  limit: number;

  /**
   * Total number of pages
   */
  @ApiProperty({
    description: 'Total number of pages',
    example: 10
  })
  totalPages: number;

  /**
   * BL-223: số booking CANCELLED có phí hủy, theo ĐÚNG các bộ lọc đang xem (trừ trạng thái).
   * Chỉ có khi bộ lọc trạng thái đang loại "Đã huỷ" (người dùng không thấy booking huỷ); ngược lại không có.
   */
  @ApiPropertyOptional({
    description: 'Số booking huỷ có phí hủy theo bộ lọc hiện tại (chỉ có khi lọc trạng thái loại CANCELLED)',
    example: 3,
  })
  cancelledWithFeeCount?: number;
}

/**
 * Type alias for backward compatibility
 * FindBookingsData is now BookingListResponseDto
 */
export type FindBookingsData = BookingListResponseDto;

/**
 * NATS response containing list of bookings with pagination
 *
 * Response structure:
 * ```
 * {
 *   success: true,
 *   data: {
 *     bookings: BookingSummary[],
 *     total: number,
 *     page: number,
 *     limit: number,
 *     totalPages: number
 *   }
 * }
 * ```
 */
export type FindBookingsNatsResponse = NatsResponse<FindBookingsData>;
