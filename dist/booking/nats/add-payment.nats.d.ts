/**
 * Add Payment to Booking NATS Contracts
 * Pattern: booking.add_payment
 */
import { NatsResponse } from '../../common';
export interface AddPaymentNatsRequest {
    bookingId: string;
    amount: number;
    paymentMethod: string;
    /** Bắt buộc khi paymentMethod = COMPANY_ACCOUNT (ghi công nợ vào tài khoản công ty). */
    corporateAccountId?: string;
    transactionId?: string;
    notes?: string;
    payerName?: string;
    tenantId: string;
    hotelId: string;
    addedBy: string;
    /** BL-261: lý do thu tiền mặt ngoại lệ (chế độ chỉ thu online) */
    cashOverrideReason?: string;
    /** BL-261: api-gateway đặt sau khi kiểm quyền payment:cash_override */
    cashOverrideApproved?: boolean;
}
export interface PaymentData {
    id: string;
    bookingId: string;
    amount: number;
    paymentMethod: string;
    transactionId?: string;
    notes?: string;
    addedBy: string;
    addedAt: string;
}
export interface AddPaymentResponseData {
    booking: {
        id: string;
        bookingCode: string;
        status: string;
        totalAmount: number;
    };
    payment: PaymentData;
}
export type AddPaymentNatsResponse = NatsResponse<AddPaymentResponseData>;
//# sourceMappingURL=add-payment.nats.d.ts.map