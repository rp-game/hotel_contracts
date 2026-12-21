/**
 * Add Payment REST DTO
 * Body shape for POST /bookings/:id/payment (ghi nhận thanh toán bổ sung giữa kỳ).
 * bookingId lấy từ @Param; tenantId/hotelId/addedBy auto-inject từ JWT ở gateway.
 */
import { PaymentMethod } from '../../payment/enums/payment.enum';
export declare class AddPaymentDto {
    amount: number;
    paymentMethod: PaymentMethod;
    corporateAccountId?: string;
    transactionId?: string;
    notes?: string;
    payerName?: string;
    tenantId?: string;
    hotelId?: string;
    addedBy?: string;
    cashOverrideReason?: string;
    /** BL-261: do api-gateway đặt sau khi kiểm quyền; giá trị client gửi bị ghi đè */
    cashOverrideApproved?: boolean;
}
//# sourceMappingURL=add-payment.dto.d.ts.map