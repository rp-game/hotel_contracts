"use strict";
/**
 * Hotel "cho phép CTV bán hàng" NATS Contracts (BL-121)
 *
 * Công tắc hai cấp:
 * - Khách sạn thuộc chuỗi (chain_id có giá trị): hiệu lực = hotel.flag ?? chain.flag ?? false
 * - Khách sạn lẻ (chain_id null): chỉ dùng cờ riêng của khách sạn, mặc định false
 * Khách sạn "hợp lệ" cho CTV khi tenant_id có giá trị và (nếu thuộc chuỗi) tenant_id = chain_id; khách sạn
 * không hợp lệ luôn bị ẩn (không sửa dữ liệu).
 *
 * Handler: inventory-service
 * Called by: api-gateway (broker-app + backoffice), booking-service (kiểm lại lúc CTV đặt phòng)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.HOTEL_BROKER_PUBLIC_PATTERNS = exports.HOTEL_BROKER_SALES_PATTERNS = void 0;
exports.HOTEL_BROKER_SALES_PATTERNS = {
    /** Trạng thái bán qua CTV của một khách sạn */
    STATUS: 'hotels.broker-sales.status',
    /** Mọi khách sạn đang bật + hợp lệ (mọi tenant) — cho Mini App */
    LIST_ENABLED: 'hotels.broker-sales.list-enabled',
    /** Cấu hình cho backoffice: chuỗi + khách sạn của tenant */
    SETTINGS: 'hotels.broker-sales.settings',
    SET_HOTEL: 'hotels.broker-sales.set-hotel',
    SET_CHAIN: 'hotels.broker-sales.set-chain',
};
/**
 * BL-214: thông tin công khai (chỉ đọc, không có giá) của khách sạn đang bật bán qua CTV — cho Mini App khi chưa là CTV.
 * Handler: inventory-service. Called by: api-gateway (broker-app, route công khai).
 */
exports.HOTEL_BROKER_PUBLIC_PATTERNS = {
    PUBLIC_INFO: 'inventory.hotels.broker-public',
};
//# sourceMappingURL=hotel-broker-sales.nats.js.map