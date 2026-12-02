import { NatsResponse } from '../../common/nats-response.interface';
export declare class BookingCancellationFeeDto {
    id: string;
    bookingId: string;
    bookingRoomId: string | null;
    roomNumber: string | null;
    inputAmount: number;
    priceInputMode: 'pre_tax' | 'post_tax';
    netAmount: number;
    taxAmount: number;
    grossAmount: number;
    recognizedDate: string;
    createdBy: string | null;
    updatedBy: string | null;
    createdAt: string;
    updatedAt: string;
}
export interface ListCancellationFeesNatsRequest {
    tenantId: string;
    hotelId: string;
    bookingId: string;
}
export interface SetCancellationFeeNatsRequest {
    tenantId: string;
    hotelId: string;
    bookingId: string;
    /** Bỏ trống = phí cấp booking (booking huỷ toàn phần) */
    bookingRoomId?: string | null;
    /** Số tiền trước/sau VAT theo cấu hình khách sạn, >= 0 */
    amount: number;
    updatedBy?: string;
}
export interface DeleteCancellationFeeNatsRequest {
    tenantId: string;
    hotelId: string;
    bookingId: string;
    feeId: string;
    updatedBy?: string;
}
export type ListCancellationFeesNatsResponse = NatsResponse<BookingCancellationFeeDto[]>;
export type SetCancellationFeeNatsResponse = NatsResponse<BookingCancellationFeeDto>;
export type DeleteCancellationFeeNatsResponse = NatsResponse<{
    deleted: boolean;
}>;
//# sourceMappingURL=cancellation-fee.nats.d.ts.map