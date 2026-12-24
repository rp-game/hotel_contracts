/**
 * BL-271: cấu hình màu trạng thái booking theo chuỗi / khách sạn.
 * Thứ tự lấy, xét riêng từng trạng thái: khách sạn → chuỗi → màu mặc định của giao diện.
 */
export declare const BOOKING_STATUS_COLOR_PATTERNS: {
    readonly GET: "inventory.booking-status-colors.get";
    readonly SET_HOTEL: "inventory.booking-status-colors.set-hotel";
    readonly SET_CHAIN: "inventory.booking-status-colors.set-chain";
};
/** 9 mục cấu hình, trùng chú thích timeline */
export declare const BOOKING_STATUS_COLOR_KEYS: readonly ["pending", "confirmed", "confirmed_overdue", "occupied", "checkout_ready", "departed", "cancelled", "no_show", "maintenance"];
export type BookingStatusColorKey = (typeof BOOKING_STATUS_COLOR_KEYS)[number];
/** Kiểu tô chung cho mọi trạng thái */
export type BookingStatusColorStyle = 'translucent' | 'solid';
export interface BookingStatusColorSet {
    /** Chỉ chứa trạng thái đã đặt, dạng #rrggbb */
    colors: Partial<Record<BookingStatusColorKey, string>>;
    /** null = chưa đặt */
    style: BookingStatusColorStyle | null;
}
export interface BookingStatusColorsResponse {
    hotelId: string | null;
    /** Kết quả đã gộp để hiển thị; style null = chưa đặt (trong mờ) */
    effective: BookingStatusColorSet;
    /** Cấu hình riêng của khách sạn (giữ cả khi chuỗi đang khoá) */
    hotel: BookingStatusColorSet | null;
    /** null = khách sạn không thuộc chuỗi */
    chain: (BookingStatusColorSet & {
        chainId: string;
        locked: boolean;
    }) | null;
}
export interface GetBookingStatusColorsNatsRequest {
    tenantId: string;
    /** Bỏ trống = chỉ lấy cấu hình chuỗi của tenant */
    hotelId?: string;
}
export interface SetHotelBookingStatusColorsNatsRequest extends BookingStatusColorSet {
    tenantId: string;
    hotelId: string;
    updatedBy?: string;
}
export interface SetChainBookingStatusColorsNatsRequest extends BookingStatusColorSet {
    tenantId: string;
    locked: boolean;
    updatedBy?: string;
}
//# sourceMappingURL=booking-status-colors.nats.d.ts.map