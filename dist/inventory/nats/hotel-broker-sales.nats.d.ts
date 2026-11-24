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
import { NatsResponse } from '../../common';
export declare const HOTEL_BROKER_SALES_PATTERNS: {
    /** Trạng thái bán qua CTV của một khách sạn */
    readonly STATUS: "hotels.broker-sales.status";
    /** Mọi khách sạn đang bật + hợp lệ (mọi tenant) — cho Mini App */
    readonly LIST_ENABLED: "hotels.broker-sales.list-enabled";
    /** Cấu hình cho backoffice: chuỗi + khách sạn của tenant */
    readonly SETTINGS: "hotels.broker-sales.settings";
    readonly SET_HOTEL: "hotels.broker-sales.set-hotel";
    readonly SET_CHAIN: "hotels.broker-sales.set-chain";
};
/** HOTEL: cờ riêng của khách sạn quyết định · CHAIN: kế thừa cờ chuỗi · DEFAULT: chưa cấu hình (tắt) */
export type BrokerSalesSource = 'HOTEL' | 'CHAIN' | 'DEFAULT';
export interface BrokerSalesHotelStatus {
    hotelId: string;
    name: string;
    address: string;
    city: string;
    stars: number | null;
    /** Tenant sở hữu dữ liệu vận hành của khách sạn (null nếu dữ liệu thiếu) */
    tenantId: string | null;
    chainId: string | null;
    /** Cờ riêng của khách sạn: true/false hoặc null (kế thừa chuỗi) */
    hotelFlag: boolean | null;
    /** Cờ của chuỗi (null nếu khách sạn lẻ hoặc chuỗi chưa cấu hình) */
    chainFlag: boolean | null;
    /** Hiệu lực cuối cùng */
    enabled: boolean;
    source: BrokerSalesSource;
    /** false: dữ liệu tenant thiếu/không khớp chuỗi → luôn ẩn khỏi CTV */
    valid: boolean;
    /** Khách sạn có đang ACTIVE không */
    active: boolean;
}
export interface BrokerSalesStatusNatsRequest {
    hotelId: string;
}
export type BrokerSalesStatusNatsResult = NatsResponse<BrokerSalesHotelStatus | null>;
export type BrokerSalesListEnabledNatsResult = NatsResponse<BrokerSalesHotelStatus[]>;
export interface BrokerSalesSettingsNatsRequest {
    /** Tenant của nhân viên đang gọi */
    tenantId: string;
    /** Giới hạn theo khách sạn của nhân viên (nếu có) */
    hotelIds?: string[];
}
export interface BrokerSalesSettingsNatsResponseData {
    /** Cờ chuỗi mà tenant này sở hữu (chain_id = tenant_id); null nếu tenant không có khách sạn thuộc chuỗi */
    chain: {
        chainId: string;
        enabled: boolean | null;
    } | null;
    hotels: BrokerSalesHotelStatus[];
}
export type BrokerSalesSettingsNatsResult = NatsResponse<BrokerSalesSettingsNatsResponseData>;
export interface BrokerSalesSetHotelNatsRequest {
    tenantId: string;
    hotelId: string;
    /** true/false = đặt riêng; null = kế thừa chuỗi */
    enabled: boolean | null;
    updatedBy?: string;
}
export interface BrokerSalesSetChainNatsRequest {
    tenantId: string;
    enabled: boolean;
    updatedBy?: string;
}
/**
 * BL-214: thông tin công khai (chỉ đọc, không có giá) của khách sạn đang bật bán qua CTV — cho Mini App khi chưa là CTV.
 * Handler: inventory-service. Called by: api-gateway (broker-app, route công khai).
 */
export declare const HOTEL_BROKER_PUBLIC_PATTERNS: {
    readonly PUBLIC_INFO: "inventory.hotels.broker-public";
};
export interface BrokerPublicHotelNatsRequest {
    hotelId: string;
}
export interface BrokerPublicHotelInfo {
    hotelId: string;
    description: string | null;
    latitude: number | null;
    longitude: number | null;
    phone: string | null;
    checkInTime: string | null;
    checkOutTime: string | null;
    /** Số loại phòng đang hoạt động */
    roomTypeCount: number;
    /** Tổng số phòng đang hoạt động */
    roomCount: number;
}
export type BrokerPublicHotelNatsResult = NatsResponse<BrokerPublicHotelInfo | null>;
//# sourceMappingURL=hotel-broker-sales.nats.d.ts.map