"use strict";
/**
 * Hotel Disable (BL-133 giai đoạn 1) — trạng thái DISABLED, vai trò được thấy/bật tắt, event đổi trạng thái.
 *
 * hotels.status là varchar tự do. DISABLED = tạm ngưng hiển thị ra ngoài (webshop, miniapp, danh sách back office
 * cho vai trò thường) và ngừng đẩy tồn kho/giá lên STAAH; booking cũ/giá/tồn kho giữ nguyên.
 * Giai đoạn 1 CHỈ chặn hiển thị — chưa chặn API/token đang đăng nhập/tạo booking (giai đoạn 2).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.HOTEL_DISABLED_ERROR_CODE = exports.HOTEL_DISABLED_PRIVILEGED_ROLES = exports.HOTEL_STATUSES = exports.HOTEL_STATUS_DISABLED = exports.HOTEL_STATUS_ACTIVE = void 0;
exports.HOTEL_STATUS_ACTIVE = 'ACTIVE';
exports.HOTEL_STATUS_DISABLED = 'DISABLED';
/** Giá trị status hợp lệ khi gọi hotels.updateStatus */
exports.HOTEL_STATUSES = ['ACTIVE', 'INACTIVE', 'MAINTENANCE', 'CLOSED', 'DISABLED'];
/**
 * Vai trò được thấy hotel DISABLED và bật/tắt Disable (PO 08/11): HOTEL_MANAGER, CHAIN_MANAGER, CHAIN_OWNER;
 * thêm vai trò nền tảng (SYSTEM_ADMIN, PLATFORM_*) để vận hành/hỗ trợ.
 */
exports.HOTEL_DISABLED_PRIVILEGED_ROLES = [
    'HOTEL_MANAGER',
    'CHAIN_MANAGER',
    'CHAIN_OWNER',
    'SYSTEM_ADMIN',
    'PLATFORM_ADMIN',
    'PLATFORM_OPERATIONS',
    'PLATFORM_BILLING',
    'PLATFORM_ANALYTICS',
    'PLATFORM_SUPPORT',
];
/** Mã lỗi gateway trả (403) khi vai trò thường truy cập hotel DISABLED */
exports.HOTEL_DISABLED_ERROR_CODE = 'HOTEL_DISABLED';
//# sourceMappingURL=hotel-status.nats.js.map