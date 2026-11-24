"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BROKER_AUTH_PATTERNS = void 0;
exports.BROKER_AUTH_PATTERNS = {
    LOGIN: 'travel-agent.broker.login',
    REFRESH: 'travel-agent.broker.refresh',
    /** Danh tính Zalo + mọi hồ sơ CTV của tài khoản */
    ME: 'travel-agent.broker.me',
    /** Hồ sơ CTV của một zaloId ở một tenant (null nếu chưa có) */
    PROFILE: 'travel-agent.broker.profile',
    /** Tạo hồ sơ PENDING cho zaloId ở tenant nếu chưa có (idempotent) */
    ENSURE_PROFILE: 'travel-agent.broker.ensure-profile',
    /** BL-214: lưu SĐT khi người dùng liên kết tài khoản (bước join) — cập nhật danh tính, link và hồ sơ CTV */
    SET_PHONE: 'travel-agent.broker.set-phone',
};
//# sourceMappingURL=broker-auth.nats.js.map