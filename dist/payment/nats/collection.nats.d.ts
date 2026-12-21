/**
 * BL-261: chế độ thu tiền theo khách sạn + phiên thu OnePay do lễ tân tạo.
 * Handler: payment-service.
 */
/** BOTH = thu đủ cách (mặc định); ONLINE_ONLY = chặn TIỀN MẶT (chuyển khoản/công nợ/OTA vẫn thu được). */
export type CollectionMode = 'BOTH' | 'ONLINE_ONLY';
/** payment.collection-settings.get */
export interface GetCollectionSettingsNatsRequest {
    tenantId: string;
    hotelId: string;
}
export interface CollectionSettingsData {
    hotelId: string;
    /** Giá trị đã cài đặt */
    mode: CollectionMode;
    /** Có OnePay đang active (điều kiện để ONLINE_ONLY có hiệu lực) */
    onlineAvailable: boolean;
    /** Chế độ đang áp dụng: ONLINE_ONLY chỉ khi mode=ONLINE_ONLY VÀ onlineAvailable */
    effectiveMode: CollectionMode;
    /** mode=ONLINE_ONLY nhưng không còn OnePay active → tạm coi như BOTH (hiển thị cảnh báo) */
    degraded: boolean;
    updatedBy?: string | null;
    updatedAt?: string | null;
}
/** payment.collection-settings.update */
export interface UpdateCollectionSettingsNatsRequest {
    tenantId: string;
    hotelId: string;
    mode: CollectionMode;
    updatedBy: string;
}
/** payment.collection.session.create */
export interface CreateCollectionSessionNatsRequest {
    tenantId: string;
    hotelId: string;
    bookingId: string;
    /** Bỏ trống = thu đúng số còn nợ; có giá trị = thu một phần (không vượt số còn nợ) */
    amount?: number;
    createdBy: string;
}
export type CollectionSessionStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'EXPIRED' | 'CANCELLED';
export interface CollectionSessionData {
    /** = payments.id */
    sessionId: string;
    bookingId: string;
    amount: number;
    currency: string;
    status: CollectionSessionStatus;
    /** URL trang thanh toán OnePay (khách quét QR/nhập thẻ tại đó). Chỉ có khi PENDING */
    paymentUrl?: string;
    expiresAt: string;
    paidAt?: string | null;
}
/** payment.collection.session.get | .cancel */
export interface CollectionSessionRefNatsRequest {
    tenantId: string;
    hotelId: string;
    sessionId: string;
    /** chỉ cancel */
    cancelledBy?: string;
}
/** payment.collection.session.public-status (không đăng nhập; chỉ trả trạng thái, không lộ booking) */
export interface PublicCollectionSessionStatusNatsRequest {
    sessionId: string;
}
export interface PublicCollectionSessionStatusData {
    status: CollectionSessionStatus;
}
//# sourceMappingURL=collection.nats.d.ts.map