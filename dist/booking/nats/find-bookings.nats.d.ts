/**
 * Find Bookings NATS Contract
 *
 * NATS Pattern: booking.find_all
 * Handler: booking-service
 * Called by: api-gateway
 * Used by: dashboard bookings list with pagination and filtering
 */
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
export declare class RoomAssignmentSummaryDto {
    id: string;
    roomNumber: string;
    roomTypeName: string;
}
export declare class BookingSummary {
    /**
     * Unique booking ID
     */
    id: string;
    /**
     * Human-readable booking code (e.g., BK2024123456)
     */
    bookingCode: string;
    /**
     * Booking status (uppercase enum: PENDING, CONFIRMED, CHECKED_IN, CHECKED_OUT, CANCELLED, COMPLETED)
     */
    status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'DEPARTED' | 'CHECKED_OUT' | 'CANCELLED' | 'COMPLETED';
    /**
     * Booking source (WEBSITE, OTA, PHONE, etc.)
     */
    source: string;
    marketSegment?: string | null;
    /**
     * Payment status (enum)
     */
    paymentStatus: 'PENDING' | 'PARTIAL' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED';
    /**
     * Check-in date (YYYY-MM-DD)
     */
    checkInDate: string;
    /**
     * Check-out date (YYYY-MM-DD)
     */
    checkOutDate: string;
    /**
     * Total booking amount
     */
    totalAmount: number;
    /**
     * Amount already paid
     */
    paidAmount: number;
    /**
     * Tax amount (service charge + VAT)
     */
    taxAmount?: number;
    /**
     * Gross amount (totalAmount + taxAmount)
     */
    grossAmount?: number;
    /**
     * Required deposit amount
     */
    requiredDeposit?: number | null;
    /**
     * Outstanding balance (grossAmount - paidAmount)
     */
    balance: number;
    /**
     * Guest full name
     */
    guestName: string;
    /**
     * Guest email (optional)
     */
    guestEmail?: string;
    /**
     * Guest phone (optional)
     */
    guestPhone?: string;
    /**
     * Number of rooms in booking
     */
    roomCount: number;
    /**
     * Number of adults
     */
    adultCount: number;
    /**
     * Number of children
     */
    childCount: number;
    /**
     * Booking creation date
     */
    createdAt: string;
    /**
     * User ID who created booking
     */
    createdBy?: string;
    /**
     * Room assignments
     */
    rooms?: RoomAssignmentSummaryDto[];
    /**
     * Tenant ID (multi-tenant isolation)
     */
    tenantId: string;
    /**
     * Hotel ID (property reference)
     */
    hotelId: string;
    /**
     * Guest ID reference
     */
    guestId: string;
    /**
     * Room type ID for this booking
     */
    roomTypeId: string;
    /**
     * Assigned room ID (null if unassigned)
     */
    roomId: string | null;
    /**
     * Assigned room number (null if unassigned)
     */
    roomNumber: string | null;
    /**
     * Room assignment status (ASSIGNED, PENDING, UNASSIGNED)
     * CRITICAL: Indicates if room has been assigned or is pending
     */
    assignmentStatus: string;
    /**
     * Booking type (OVERNIGHT, HOURLY)
     */
    bookingType: string;
    /**
     * Start time for hourly bookings (HH:mm format)
     */
    startTime?: string;
    /**
     * End time for hourly bookings (HH:mm format)
     */
    endTime?: string;
    /**
     * Last update timestamp
     */
    updatedAt: string;
    /**
     * User ID who last updated booking
     */
    updatedBy?: string;
    /**
     * Guest special requests
     */
    specialRequests?: string;
    /**
     * Expected check-in time (ISO timestamp). Resolved by server: per-booking override → hotel default setting.
     * For hourly bookings uses startTime on checkInDate.
     */
    expectedCheckInTime?: string;
    /**
     * Expected check-out time (ISO timestamp). Resolved by server: per-booking override → hotel default setting.
     * For hourly bookings uses endTime on checkOutDate.
     */
    expectedCheckOutTime?: string;
    groupId?: string | null;
    groupName?: string | null;
    groupBlockCode?: string | null;
    folioGroupId?: string | null;
    travelAgentId?: string | null;
    travelAgentName?: string | null;
    agentReference?: string | null;
    otaBookingId?: string | null;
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
export declare class BookingListResponseDto {
    /**
     * Array of booking summaries
     */
    bookings: BookingSummary[];
    /**
     * Total number of bookings matching filters
     */
    total: number;
    /**
     * Current page number (1-indexed)
     */
    page: number;
    /**
     * Number of items per page
     */
    limit: number;
    /**
     * Total number of pages
     */
    totalPages: number;
    /**
     * BL-223: số booking CANCELLED có phí hủy, theo ĐÚNG các bộ lọc đang xem (trừ trạng thái).
     * Chỉ có khi bộ lọc trạng thái đang loại "Đã huỷ" (người dùng không thấy booking huỷ); ngược lại không có.
     */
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
//# sourceMappingURL=find-bookings.nats.d.ts.map