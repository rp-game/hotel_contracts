/**
 * Find One Booking NATS Contract
 *
 * NATS Pattern: booking.find_one
 * Handler: booking-service
 * Called by: api-gateway
 * Used by: booking detail page and calendar modal
 */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsUUID, IsString } from 'class-validator';
import { NatsResponse } from '../../common/nats-response.interface';
import { BookingServiceResponseDto, FolioItemDto } from '../dto/booking-response.dto';
import { PricingBreakdownDto } from '../dto/pricing-breakdown.dto';

export class BookingRoom {
  @ApiProperty({ description: 'Room ID' })
  id: string;

  @ApiProperty({ description: 'Room number (e.g., "101")' })
  roomNumber: string;

  @ApiPropertyOptional({ type: String, description: 'Physical room ID (inventory) assigned to this booking room; absent if not assigned yet' })
  roomId?: string;

  @ApiProperty({ description: 'Room type ID' })
  roomTypeId: string;

  @ApiProperty({ description: 'Room type name' })
  roomTypeName: string;

  @ApiProperty({ description: 'Check-in date for this room' })
  checkInDate: string;

  @ApiProperty({ description: 'Check-out date for this room' })
  checkOutDate: string;

  @ApiProperty({ description: 'Price per night for this room' })
  pricePerNight: number;

  @ApiProperty({ description: 'Total price for this room' })
  totalPrice: number;

  @ApiPropertyOptional({ description: 'Tax amount for this room' })
  taxAmount?: number;

  @ApiPropertyOptional({ description: 'Gross amount (totalPrice + taxAmount)' })
  grossAmount?: number;

  @ApiPropertyOptional({ description: 'Whether price was manually overridden' })
  isPriceOverride?: boolean;

  @ApiPropertyOptional({ description: 'Per-night pricing breakdown' })
  pricingBreakdown?: Record<string, any>;

  @ApiPropertyOptional({ description: 'Adult guest count' })
  adultCount?: number;

  @ApiPropertyOptional({ description: 'Child guest count' })
  childCount?: number;

  // ─── Phase 1 per-room dates (BookingRoom already had checkIn/Out — add the rest) ───

  @ApiPropertyOptional({ description: 'Per-room HOURLY start time (HH:MM:SS)' })
  startTime?: string;

  @ApiPropertyOptional({ description: 'Per-room HOURLY end time (HH:MM:SS)' })
  endTime?: string;

  @ApiPropertyOptional({ description: 'Per-room actual check-in timestamp' })
  actualCheckInTime?: string;

  @ApiPropertyOptional({ description: 'Per-room actual check-out timestamp' })
  actualCheckOutTime?: string;

  @ApiPropertyOptional({ description: 'Per-room estimated/approved check-in timestamp (ISO)' })
  estimatedCheckInTime?: string;

  @ApiPropertyOptional({ description: 'Per-room estimated/approved check-out timestamp (ISO)' })
  estimatedCheckOutTime?: string;

  @ApiPropertyOptional({ description: 'Per-room early check-in fee (VND, gross)' })
  earlyCheckInFee?: number | null;

  @ApiPropertyOptional({ description: 'Per-room late check-out fee (VND, gross)' })
  lateCheckOutFee?: number | null;

  @ApiPropertyOptional({
    description: 'Per-room reservation status',
    enum: ['PENDING', 'CONFIRMED', 'CHECKED_IN', 'DEPARTED', 'CHECKED_OUT', 'CANCELLED', 'NO_SHOW'],
  })
  status?: string;
}

export class BookingGuest {
  @ApiProperty({ description: 'Guest ID' })
  id: string;

  @ApiProperty({ description: 'Guest first name' })
  firstName: string;

  @ApiProperty({ description: 'Guest last name' })
  lastName: string;

  @ApiProperty({ description: 'Guest full name' })
  fullName: string;

  @ApiProperty({ description: 'Guest email' })
  email: string;

  @ApiProperty({ description: 'Guest phone number' })
  phone: string;

  @ApiPropertyOptional({ description: 'Guest nationality' })
  nationality?: string;

  @ApiPropertyOptional({ description: 'Guest ID type (passport, driver license, etc.)' })
  idType?: string;

  @ApiPropertyOptional({ description: 'Guest ID number' })
  idNumber?: string;

  @ApiPropertyOptional({ description: 'Guest address' })
  address?: string;
}

export class BookingPayment {
  @ApiProperty({ description: 'Payment ID' })
  id: string;

  @ApiProperty({ description: 'Payment method' })
  method: string;

  @ApiProperty({
    description: 'Payment status',
    enum: ['PENDING', 'PARTIAL', 'COMPLETED', 'FAILED', 'CANCELLED', 'REFUNDED'],
  })
  status: 'PENDING' | 'PARTIAL' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED';

  @ApiProperty({ description: 'Amount paid' })
  amount: number;

  @ApiPropertyOptional({ description: 'Payment date' })
  paidAt?: string;

  @ApiPropertyOptional({ description: 'Transaction reference' })
  transactionRef?: string;

  @ApiPropertyOptional({ description: 'Payer name' })
  payerName?: string;

  @ApiPropertyOptional({ description: 'User ID who recorded the payment' })
  createdBy?: string;

  @ApiPropertyOptional({ description: 'Payment notes' })
  notes?: string;
}

export class GetBookingByIdRequest {
  @ApiProperty({ description: 'Tenant ID', format: 'uuid' })
  @IsUUID()
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID', format: 'uuid' })
  @IsUUID()
  hotelId: string;

  @ApiProperty({ description: 'Booking ID', format: 'uuid' })
  @IsUUID()
  bookingId: string;
}

export class GetBookingByIdResponse {
  @ApiProperty({ description: 'Booking ID' })
  id: string;

  @ApiProperty({ description: 'Booking code (e.g., BK2024123456)' })
  bookingCode: string;

  @ApiProperty({
    description: 'Booking status',
    enum: ['PENDING', 'CONFIRMED', 'CHECKED_IN', 'DEPARTED', 'CHECKED_OUT', 'CANCELLED'],
  })
  status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'DEPARTED' | 'CHECKED_OUT' | 'CANCELLED';

  @ApiProperty({ description: 'Booking source (WEBSITE, OTA, PHONE, WALK_IN, etc.)' })
  source: string;

  @ApiProperty({
    description: 'Payment status',
    enum: ['PENDING', 'PARTIAL', 'COMPLETED', 'FAILED', 'CANCELLED', 'REFUNDED'],
  })
  paymentStatus: 'PENDING' | 'PARTIAL' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED';

  @ApiProperty({ description: 'Check-in date (YYYY-MM-DD)' })
  checkInDate: string;

  @ApiProperty({ description: 'Check-out date (YYYY-MM-DD)' })
  checkOutDate: string;

  @ApiPropertyOptional({ description: 'Booking type', enum: ['OVERNIGHT', 'HOURLY'] })
  bookingType?: string;

  @ApiPropertyOptional({ description: 'Start time for hourly bookings (HH:MM:SS)' })
  startTime?: string;

  @ApiPropertyOptional({ description: 'End time for hourly bookings (HH:MM:SS)' })
  endTime?: string;

  @ApiPropertyOptional({ description: 'Estimated check-in time' })
  estimatedCheckInTime?: Date;

  @ApiPropertyOptional({ description: 'Estimated check-out time' })
  estimatedCheckOutTime?: Date;

  @ApiProperty({ description: 'Total booking amount' })
  totalAmount: number;

  @ApiPropertyOptional({ description: 'Total tax amount across all rooms' })
  taxAmount?: number;

  @ApiPropertyOptional({ description: 'Gross total (totalAmount + taxAmount)' })
  grossAmount?: number;

  @ApiPropertyOptional({ description: 'Required deposit (when rate plan requires DEPOSIT_REQUIRED)' })
  requiredDeposit?: number | null;

  @ApiProperty({ description: 'Amount already paid' })
  paidAmount: number;

  @ApiProperty({ description: 'Outstanding balance' })
  balance: number;

  @ApiProperty({ description: 'Rooms in this booking', type: [BookingRoom] })
  rooms: BookingRoom[];

  @ApiProperty({ description: 'Primary guest information', type: BookingGuest })
  mainGuest: BookingGuest;

  @ApiPropertyOptional({ description: 'Additional guests', type: [BookingGuest] })
  additionalGuests?: BookingGuest[];

  @ApiProperty({ description: 'Payment records', type: [BookingPayment] })
  payments: BookingPayment[];

  @ApiPropertyOptional({ description: 'Additional services charged to this booking', type: [BookingServiceResponseDto] })
  services?: BookingServiceResponseDto[];

  @ApiPropertyOptional({ description: 'Folio line items (rooms + services + discounts)', type: [FolioItemDto] })
  folio?: FolioItemDto[];

  @ApiPropertyOptional({ description: 'Grand total computed from folio (rooms + services)' })
  grandTotal?: number;

  @ApiPropertyOptional({ description: 'Special requests from guest' })
  specialRequests?: string;

  @ApiPropertyOptional({ description: 'Internal notes about the booking' })
  notes?: string;

  @ApiProperty({ description: 'Booking creation date' })
  createdAt: string;

  @ApiProperty({ description: 'Last update date' })
  updatedAt: string;

  @ApiPropertyOptional({ description: 'User who created the booking' })
  createdBy?: string;

  @ApiPropertyOptional({ description: 'User who last updated the booking' })
  updatedBy?: string;

  @ApiPropertyOptional({ description: 'Actual check-in time' })
  actualCheckInTime?: string;

  @ApiPropertyOptional({ description: 'Actual check-out time' })
  actualCheckOutTime?: string;

  @ApiPropertyOptional({ description: 'Invoice info saved at depart, cleared after finalize' })
  pendingInvoiceInfo?: {
    invoiceRequired: boolean;
    companyName?: string;
    taxCode?: string;
    address?: string;
    email?: string;
  } | null;

  @ApiPropertyOptional({ description: 'Additional charges (net, no tax)' })
  additionalCharges?: number;

  @ApiPropertyOptional({ description: 'Late checkout fee (net)' })
  lateCheckOutFee?: number | null;

  @ApiPropertyOptional({ description: 'Late checkout fee (gross, with tax)' })
  lateCheckOutFeeGross?: number | null;

  @ApiPropertyOptional({ description: 'Late checkout fee VAT rate' })
  lateCheckOutFeeVatRate?: number | null;

  @ApiPropertyOptional({ description: 'Late checkout fee service charge rate' })
  lateCheckOutFeeServiceChargeRate?: number | null;

  @ApiPropertyOptional({ description: 'Pricing breakdown with adjustments and ratePlanSnapshot', type: () => PricingBreakdownDto })
  pricingBreakdown?: PricingBreakdownDto;

  @ApiPropertyOptional({ description: 'Rate plan ID applied to this booking', format: 'uuid' })
  ratePlanId?: string;

  // Corporate account info
  @ApiPropertyOptional({ description: 'Corporate account ID', type: String, nullable: true, format: 'uuid' })
  corporateId?: string | null;

  @ApiPropertyOptional({ description: 'Corporate account name', type: String, nullable: true })
  corporateName?: string | null;

  @ApiPropertyOptional({ description: 'Sales person ID', type: String, nullable: true, format: 'uuid' })
  salesPersonId?: string | null;

  @ApiPropertyOptional({ description: 'Sales person name', type: String, nullable: true })
  salesPersonName?: string | null;

  // Travel agent info
  @ApiPropertyOptional({ description: 'Travel agent ID', type: String, nullable: true, format: 'uuid' })
  travelAgentId?: string | null;

  @ApiPropertyOptional({ description: 'Travel agent name', type: String, nullable: true })
  travelAgentName?: string | null;

  @ApiPropertyOptional({ description: 'Agent reference number', type: String, nullable: true })
  agentReference?: string | null;

  // Folio group (gộp folio thanh toán)
  @ApiPropertyOptional({ description: 'Folio group ID', type: String, nullable: true, format: 'uuid' })
  folioGroupId?: string | null;

  // Group booking info
  @ApiPropertyOptional({ description: 'Group booking ID', type: String, nullable: true, format: 'uuid' })
  groupId?: string | null;

  @ApiPropertyOptional({ description: 'Màu theo đoàn (vạch trên timeline)', type: String, nullable: true })
  groupColor?: string | null;

  @ApiPropertyOptional({ description: 'Group booking name', type: String, nullable: true })
  groupName?: string | null;

  @ApiPropertyOptional({ description: 'Group block code', type: String, nullable: true })
  groupBlockCode?: string | null;

  // OTA information
  @ApiPropertyOptional({ description: 'OTA booking ID' })
  otaBookingId?: string;

  @ApiPropertyOptional({ description: 'OTA booking reference' })
  otaBookingReference?: string;

  @ApiPropertyOptional({ description: 'OTA payment type: Hotel Collect or Channel Collect' })
  otaPaymentType?: string | null;
}

export type GetBookingByIdNatsResponse = NatsResponse<GetBookingByIdResponse>;
