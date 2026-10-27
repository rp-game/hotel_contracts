"use strict";
/**
 * Broker (CTV) Mini App Auth NATS Contracts
 *
 * Handler: booking-service (sở hữu travel_agents + liên kết Zalo + refresh token)
 * Called by: api-gateway (module broker-app)
 *
 * CTV = travel_agents loại INDIVIDUAL. Gateway tự xác thực Zalo (đổi token lấy zaloId/SĐT) và ký JWT;
 * booking-service chỉ lưu hồ sơ, liên kết Zalo và hash refresh token (xoay vòng).
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BROKER_AUTH_PATTERNS = void 0;
exports.BROKER_AUTH_PATTERNS = {
    LOGIN: 'travel-agent.broker.login',
    REFRESH: 'travel-agent.broker.refresh',
    ME: 'travel-agent.broker.me',
};
//# sourceMappingURL=broker-auth.nats.js.map