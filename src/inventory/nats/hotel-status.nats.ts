/**
 * Hotel Disable (BL-133 giai đoạn 1) — trạng thái DISABLED, vai trò được thấy/bật tắt, event đổi trạng thái.
 *
 * hotels.status là varchar tự do. DISABLED = tạm ngưng hiển thị ra ngoài (webshop, miniapp, danh sách back office
 * cho vai trò thường) và ngừng đẩy tồn kho/giá lên STAAH; booking cũ/giá/tồn kho giữ nguyên.
 * Giai đoạn 1 CHỈ chặn hiển thị — chưa chặn API/token đang đăng nhập/tạo booking (giai đoạn 2).
 */

export const HOTEL_STATUS_ACTIVE = 'ACTIVE';
export const HOTEL_STATUS_DISABLED = 'DISABLED';

/** Giá trị status hợp lệ khi gọi hotels.updateStatus */
export const HOTEL_STATUSES = ['ACTIVE', 'INACTIVE', 'MAINTENANCE', 'CLOSED', 'DISABLED'] as const;
export type HotelStatusValue = (typeof HOTEL_STATUSES)[number];

/**
 * Vai trò được thấy hotel DISABLED và bật/tắt Disable (PO 08/11): HOTEL_MANAGER, CHAIN_MANAGER, CHAIN_OWNER;
 * thêm vai trò nền tảng (SYSTEM_ADMIN, PLATFORM_*) để vận hành/hỗ trợ.
 */
export const HOTEL_DISABLED_PRIVILEGED_ROLES: readonly string[] = [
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
export const HOTEL_DISABLED_ERROR_CODE = 'HOTEL_DISABLED';

/**
 * Event hotel.status.changed — inventory-service phát sau khi đổi status thành công.
 * Consumer: channel-service (to=ACTIVE từ DISABLED → full sync lại STAAH).
 */
export interface HotelStatusChangedEvent {
  hotelId: string;
  tenantId: string;
  chainId?: string | null;
  from: string;
  to: string;
  changedBy?: string | null;
  changedByName?: string | null;
  changedAt: string;
}
