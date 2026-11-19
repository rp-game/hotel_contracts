/**
 * Broker (CTV) booking NATS Contracts (BL-111)
 *
 * Handler: booking-service. Called by: api-gateway (broker-app, travel-agents/broker-cancel-requests).
 * Gateway tính báo giá + kiểm quyền; booking-service đi qua đúng luồng createBooking + tồn kho.
 */
import { NatsResponse } from '../../common/nats-response.interface';
export declare const BROKER_BOOKING_PATTERNS: {
    readonly CREATE: "travel-agent.broker.booking.create";
    readonly LIST: "travel-agent.broker.booking.list";
    readonly GET: "travel-agent.broker.booking.get";
    readonly CANCEL_REQUEST: "travel-agent.broker.booking.cancel_request";
    readonly ADMIN_CANCEL_LIST: "travel-agent.broker.booking.admin_cancel_list";
    readonly ADMIN_CANCEL_RESOLVE: "travel-agent.broker.booking.admin_cancel_resolve";
};
export interface BrokerBookingCreateNatsRequest {
    tenantId: string;
    travelAgentId: string;
    hotelId: string;
    roomTypeId: string;
    roomTypeName: string;
    /** Rate plan CTV do gateway chọn (server-side); giá do booking-service tính từ rate plan, không nhận giá từ client */
    ratePlanId: string;
    checkIn: string;
    checkOut: string;
    rooms: number;
    guestName: string;
    guestPhone: string;
    notes?: string;
    /** Khoá chống bấm đúp (header Idempotency-Key) */
    idempotencyKey?: string;
    /** Tổng gói báo giá lúc đặt, để ghi log chênh lệch với giá booking thực tế */
    quotedTotal?: number;
    /**
     * Gateway đặt true khi báo giá báo hết phòng: booking-service chỉ tra khoá idempotency (có đơn cũ thì trả replayed=true),
     * không chèn khoá, không đặt phòng; chưa có đơn thì báo SOLD_OUT. Dùng cho gửi lại sau mất mạng khi phòng cuối đã bị chính đơn đầu giữ.
     */
    replayOnly?: boolean;
}
export interface BrokerBookingSummary {
    id: string;
    bookingCode: string;
    hotelId: string;
    status: string;
    guestName: string | null;
    guestPhone: string | null;
    checkInDate: string;
    checkOutDate: string;
    nights: number;
    roomCount: number;
    roomTypeName: string | null;
    totalAmount: number;
    /** CTV tự đặt (true) hay booking gắn mã giới thiệu của CTV (false) */
    bookedByBroker: boolean;
    createdAt: string;
    /** Hoa hồng dự kiến (trước thuế) theo cấu hình CTV, hoặc số đã chốt khi có commission record */
    commission: {
        gross: number;
        tax: number;
        net: number;
        finalized: boolean;
        /** Trạng thái chi trả của commission record: PENDING | APPROVED | PAID | ON_HOLD | CANCELLED */
        payoutStatus: string | null;
    };
    /** Yêu cầu huỷ đang chờ khách sạn xử lý (nếu có) */
    cancelRequest: {
        id: string;
        status: string;
        reason: string;
        createdAt: string;
    } | null;
}
export type BrokerBookingCreateNatsResult = NatsResponse<{
    booking: BrokerBookingSummary;
    replayed: boolean;
}>;
export interface BrokerBookingListNatsRequest {
    /** BL-121: mọi hồ sơ CTV (mỗi tenant một hồ sơ) của tài khoản Zalo đang đăng nhập — do gateway xác định từ DB */
    travelAgentIds: string[];
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
}
export interface BrokerBookingListNatsResponseData {
    data: BrokerBookingSummary[];
    total: number;
    page: number;
    limit: number;
}
export interface BrokerBookingGetNatsRequest {
    travelAgentIds: string[];
    bookingId: string;
}
export interface BrokerCancelRequestNatsRequest {
    travelAgentIds: string[];
    bookingId: string;
    reason: string;
}
export interface BrokerCancelRequestDto {
    id: string;
    bookingId: string;
    bookingCode: string;
    hotelId: string;
    travelAgentId: string;
    travelAgentName: string | null;
    guestName: string | null;
    checkInDate: string;
    checkOutDate: string;
    bookingStatus: string;
    reason: string;
    /** PENDING | APPROVED | REJECTED */
    status: string;
    decisionNote: string | null;
    decidedBy: string | null;
    decidedAt: string | null;
    createdAt: string;
}
export interface BrokerCancelAdminListNatsRequest {
    tenantId: string;
    hotelId?: string;
    status?: string;
    page?: number;
    limit?: number;
    /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
    scopeHotelIds?: string[];
}
export interface BrokerCancelAdminListNatsResponseData {
    data: BrokerCancelRequestDto[];
    total: number;
    page: number;
    limit: number;
}
export interface BrokerCancelAdminResolveNatsRequest {
    tenantId: string;
    requestId: string;
    scopeHotelId?: string;
    /** APPROVE = huỷ booking theo luồng hiện có; REJECT = từ chối yêu cầu */
    action: 'APPROVE' | 'REJECT';
    note?: string;
    decidedBy: string;
    /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
    scopeHotelIds?: string[];
}
//# sourceMappingURL=broker-booking.nats.d.ts.map