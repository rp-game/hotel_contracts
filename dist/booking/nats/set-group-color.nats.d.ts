import { NatsResponse } from '../../common';
/** Bảng 12 màu "theo đoàn" chọn trên booking (vạch trên ô timeline) */
export declare const BOOKING_GROUP_COLORS: readonly ["#e60000", "#ff7a00", "#ffd000", "#00a81c", "#006b2d", "#00b8d4", "#0057ff", "#002a8f", "#7a00cc", "#e6007e", "#7a3e00", "#000000"];
export interface SetBookingGroupColorNatsRequest {
    tenantId: string;
    hotelId: string;
    bookingId: string;
    /** null = bỏ màu đã chọn */
    groupColor: string | null;
}
export interface SetBookingGroupColorResponse {
    bookingId: string;
    groupColor: string | null;
}
export type SetBookingGroupColorNatsResponse = NatsResponse<SetBookingGroupColorResponse>;
//# sourceMappingURL=set-group-color.nats.d.ts.map