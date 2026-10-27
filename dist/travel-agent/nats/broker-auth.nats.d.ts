/**
 * Broker (CTV) Mini App Auth NATS Contracts
 *
 * Handler: booking-service (sở hữu travel_agents + liên kết Zalo + refresh token)
 * Called by: api-gateway (module broker-app)
 *
 * CTV = travel_agents loại INDIVIDUAL. Gateway tự xác thực Zalo (đổi token lấy zaloId/SĐT) và ký JWT;
 * booking-service chỉ lưu hồ sơ, liên kết Zalo và hash refresh token (xoay vòng).
 */
import { NatsResponse } from '../../common/nats-response.interface';
export declare const BROKER_AUTH_PATTERNS: {
    readonly LOGIN: "travel-agent.broker.login";
    readonly REFRESH: "travel-agent.broker.refresh";
    readonly ME: "travel-agent.broker.me";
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
    /** true khi hồ sơ vừa được tạo ở lần đăng nhập này */
    isNew: boolean;
    /** Đã có đủ CCCD/MST/ngân hàng để chi hoa hồng (BL-112) */
    hasTaxInfo: boolean;
    /** PERCENTAGE | FLAT_PER_NIGHT | FLAT_PER_STAY — cách tính hoa hồng của CTV */
    commissionType: string;
    commissionRate: number;
}
export interface BrokerLoginNatsRequest {
    tenantId: string;
    zaloId: string;
    /** SĐT đã chuẩn hoá do gateway lấy từ Zalo Open API */
    phone: string;
    zaloName?: string;
    /** sha256 hex của refresh token mới (gateway giữ bản rõ) */
    refreshTokenHash: string;
    refreshTokenExpiresAt: string;
}
export type BrokerLoginNatsResult = NatsResponse<BrokerProfile>;
export interface BrokerRefreshNatsRequest {
    tenantId: string;
    oldTokenHash: string;
    newTokenHash: string;
    newTokenExpiresAt: string;
}
export type BrokerRefreshOutcome = 'OK' | 'INVALID' | 'EXPIRED' | 'REUSED' | 'BLOCKED';
export interface BrokerRefreshNatsResponseData {
    outcome: BrokerRefreshOutcome;
    profile?: BrokerProfile;
}
export type BrokerRefreshNatsResult = NatsResponse<BrokerRefreshNatsResponseData>;
export interface BrokerMeNatsRequest {
    tenantId: string;
    travelAgentId: string;
}
export type BrokerMeNatsResult = NatsResponse<BrokerProfile | null>;
//# sourceMappingURL=broker-auth.nats.d.ts.map