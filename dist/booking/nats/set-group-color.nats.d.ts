import { NatsResponse } from '../../common';
/** Bảng 12 màu "theo đoàn" chọn trên booking (vạch trên ô timeline) */
export declare const BOOKING_GROUP_COLORS: readonly ["#fadb14", "#36cfc9", "#ff85c0", "#95de64", "#ffffff", "#ffa940", "#5cdbd3", "#b37feb", "#69c0ff", "#a0d911", "#874d00", "#111827"];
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