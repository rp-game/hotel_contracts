/**
 * Broker (CTV) Mini App Auth NATS Contracts
 *
 * Handler: booking-service (sở hữu travel_agents + liên kết Zalo + refresh token)
 * Called by: api-gateway (module broker-app)
 *
 * CTV = travel_agents loại INDIVIDUAL. Gateway tự xác thực Zalo (đổi token lấy zaloId/SĐT) và ký JWT;
 * booking-service chỉ lưu hồ sơ, liên kết Zalo và hash refresh token (xoay vòng).
 *
 * BL-121: một tài khoản Zalo phục vụ MỌI tenant. Token chỉ định danh theo zaloId; mỗi tenant một hồ sơ
 * travel_agents riêng (tạo lười khi CTV xin làm CTV ở một khách sạn của tenant đó).
 */
import { NatsResponse } from '../../common/nats-response.interface';
export declare const BROKER_AUTH_PATTERNS: {
    readonly LOGIN: "travel-agent.broker.login";
    readonly REFRESH: "travel-agent.broker.refresh";
    /** Danh tính Zalo + mọi hồ sơ CTV của tài khoản */
    readonly ME: "travel-agent.broker.me";
    /** Hồ sơ CTV của một zaloId ở một tenant (null nếu chưa có) */
    readonly PROFILE: "travel-agent.broker.profile";
    /** Tạo hồ sơ PENDING cho zaloId ở tenant nếu chưa có (idempotent) */
    readonly ENSURE_PROFILE: "travel-agent.broker.ensure-profile";
    /** BL-214: lưu SĐT khi người dùng liên kết tài khoản (bước join) — cập nhật danh tính, link và hồ sơ CTV */
    readonly SET_PHONE: "travel-agent.broker.set-phone";
};
export interface BrokerProfile {
    travelAgentId: string;
    tenantId: string;
    agentCode: string;
    agentName: string;
    phone: string | null;
    /** PENDING | ACTIVE | REJECTED | SUSPENDED | INACTIVE */
    status: string;
    /** INDIVIDUAL | COMPANY */
    type: string;
    /** true khi hồ sơ vừa được tạo ở lần gọi này */
    isNew: boolean;
    /** Đã có đủ CCCD/MST/ngân hàng để chi hoa hồng (BL-112) */
    hasTaxInfo: boolean;
    /** PERCENTAGE | FLAT_PER_NIGHT | FLAT_PER_STAY — cách tính hoa hồng của CTV */
    commissionType: string;
    commissionRate: number;
}
/** Danh tính Zalo (không gắn tenant) kèm các hồ sơ CTV theo tenant (có thể rỗng) */
export interface BrokerIdentity {
    zaloId: string;
    /** BL-214: null cho đến khi người dùng liên kết SĐT (đăng nhập chỉ bằng access token) */
    phone: string | null;
    zaloName: string | null;
    profiles: BrokerProfile[];
    /** BL-211: user đã rút đồng ý chia sẻ dữ liệu (webhook Zalo user.revoke.consent) → gateway từ chối mọi route CTV (403) */
    consentRevoked?: boolean;
}
export interface BrokerLoginNatsRequest {
    zaloId: string;
    /** SĐT đã chuẩn hoá do gateway lấy từ Zalo Open API; BL-214: vắng khi đăng nhập chỉ bằng access token */
    phone?: string | null;
    zaloName?: string;
    /** sha256 hex của refresh token mới (gateway giữ bản rõ) */
    refreshTokenHash: string;
    refreshTokenExpiresAt: string;
}
export type BrokerLoginNatsResult = NatsResponse<BrokerIdentity>;
export interface BrokerRefreshNatsRequest {
    oldTokenHash: string;
    newTokenHash: string;
    newTokenExpiresAt: string;
}
export type BrokerRefreshOutcome = 'OK' | 'INVALID' | 'EXPIRED' | 'REUSED';
export interface BrokerRefreshNatsResponseData {
    outcome: BrokerRefreshOutcome;
    identity?: BrokerIdentity;
}
export type BrokerRefreshNatsResult = NatsResponse<BrokerRefreshNatsResponseData>;
export interface BrokerMeNatsRequest {
    zaloId: string;
}
export type BrokerMeNatsResult = NatsResponse<BrokerIdentity | null>;
export interface BrokerProfileNatsRequest {
    zaloId: string;
    tenantId: string;
}
export type BrokerProfileNatsResult = NatsResponse<BrokerProfile | null>;
export interface BrokerEnsureProfileNatsRequest {
    zaloId: string;
    tenantId: string;
}
export type BrokerEnsureProfileNatsResult = NatsResponse<BrokerProfile>;
/** BL-214: gateway đã đổi phone token lấy SĐT (không tin SĐT từ client) */
export interface BrokerSetPhoneNatsRequest {
    zaloId: string;
    /** SĐT đã chuẩn hoá */
    phone: string;
}
export type BrokerSetPhoneNatsResult = NatsResponse<BrokerIdentity>;
//# sourceMappingURL=broker-auth.nats.d.ts.map