/**
 * Find One Booking NATS Contract
 *
 * NATS Pattern: booking.find_one
 * Handler: booking-service
 * Called by: api-gateway
 * Used by: booking detail page and calendar modal
 */
import { NatsResponse } from '../../common/nats-response.interface';
import { BookingServiceResponseDto, FolioItemDto } from '../dto/booking-response.dto';
import { PricingBreakdownDto } from '../dto/pricing-breakdown.dto';
export declare class BookingRoom {
    id: string;
    roomNumber: string;
    roomId?: string;
    roomTypeId: string;
    roomTypeName: string;
    checkInDate: string;
    checkOutDate: string;
    pricePerNight: number;
    totalPrice: number;
    taxAmount?: number;
    grossAmount?: number;
    isPriceOverride?: boolean;
    pricingBreakdown?: Record<string, any>;
    adultCount?: number;
    childCount?: number;
    startTime?: string;
    endTime?: string;
    actualCheckInTime?: string;
    actualCheckOutTime?: string;
    estimatedCheckInTime?: string;
    estimatedCheckOutTime?: string;
    earlyCheckInFee?: number | null;
    lateCheckOutFee?: number | null;
    status?: string;
}
export declare class BookingGuest {
    id: string;
    firstName: string;
    lastName: string;
    fullName: string;
    email: string;
    phone: string;
    nationality?: string;
    idType?: string;
    idNumber?: string;
    address?: string;
}
export declare class BookingPayment {
    id: string;
    method: string;
    status: 'PENDING' | 'PARTIAL' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED';
    amount: number;
    paidAt?: string;
    transactionRef?: string;
    payerName?: string;
    createdBy?: string;
    notes?: string;
}
export declare class GetBookingByIdRequest {
    tenantId: string;
    hotelId: string;
    bookingId: string;
}
export declare class GetBookingByIdResponse {
    id: string;
    bookingCode: string;
    status: 'PENDING' | 'CONFIRMED' | 'CHECKED_IN' | 'DEPARTED' | 'CHECKED_OUT' | 'CANCELLED';
    source: string;
    paymentStatus: 'PENDING' | 'PARTIAL' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'REFUNDED';
    checkInDate: string;
    checkOutDate: string;
    bookingType?: string;
    startTime?: string;
    endTime?: string;
    estimatedCheckInTime?: Date;
    estimatedCheckOutTime?: Date;
    totalAmount: number;
    taxAmount?: number;
    grossAmount?: number;
    requiredDeposit?: number | null;
    paidAmount: number;
    balance: number;
    rooms: BookingRoom[];
    mainGuest: BookingGuest;
    additionalGuests?: BookingGuest[];
    payments: BookingPayment[];
    services?: BookingServiceResponseDto[];
    folio?: FolioItemDto[];
    grandTotal?: number;
    specialRequests?: string;
    notes?: string;
    createdAt: string;
    updatedAt: string;
    createdBy?: string;
    updatedBy?: string;
    actualCheckInTime?: string;
    actualCheckOutTime?: string;
    pendingInvoiceInfo?: {
        invoiceRequired: boolean;
        companyName?: string;
        taxCode?: string;
        address?: string;
        email?: string;
    } | null;
    additionalCharges?: number;
    lateCheckOutFee?: number | null;
    lateCheckOutFeeGross?: number | null;
    lateCheckOutFeeVatRate?: number | null;
    lateCheckOutFeeServiceChargeRate?: number | null;
    pricingBreakdown?: PricingBreakdownDto;
    ratePlanId?: string;
    corporateId?: string | null;
    corporateName?: string | null;
    salesPersonId?: string | null;
    salesPersonName?: string | null;
    travelAgentId?: string | null;
    travelAgentName?: string | null;
    agentReference?: string | null;
    folioGroupId?: string | null;
    groupId?: string | null;
    groupColor?: string | null;
    groupName?: string | null;
    groupBlockCode?: string | null;
    otaBookingId?: string;
    otaBookingReference?: string;
    otaPaymentType?: string | null;
}
export type GetBookingByIdNatsResponse = NatsResponse<GetBookingByIdResponse>;
//# sourceMappingURL=find-one-booking.nats.d.ts.map