"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BOOKING_STATUS_COLOR_KEYS = exports.BOOKING_STATUS_COLOR_PATTERNS = void 0;
/**
 * BL-271: cấu hình màu trạng thái booking theo chuỗi / khách sạn.
 * Thứ tự lấy, xét riêng từng trạng thái: khách sạn → chuỗi → màu mặc định của giao diện.
 */
exports.BOOKING_STATUS_COLOR_PATTERNS = {
    GET: 'inventory.booking-status-colors.get',
    SET_HOTEL: 'inventory.booking-status-colors.set-hotel',
    SET_CHAIN: 'inventory.booking-status-colors.set-chain',
};
/** 9 mục cấu hình, trùng chú thích timeline */
exports.BOOKING_STATUS_COLOR_KEYS = [
    'pending', 'confirmed', 'confirmed_overdue', 'occupied', 'checkout_ready',
    'departed', 'cancelled', 'no_show', 'maintenance',
];
//# sourceMappingURL=booking-status-colors.nats.js.map