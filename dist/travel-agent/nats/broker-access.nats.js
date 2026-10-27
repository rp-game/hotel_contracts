"use strict";
/**
 * Broker (CTV) hotel access NATS Contracts (BL-109)
 *
 * Handler: booking-service (bảng travel_agent_hotel_access)
 * Called by: api-gateway (broker-app cho CTV; travel-agent/broker-access cho nhân viên)
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BROKER_ACCESS_PATTERNS = void 0;
exports.BROKER_ACCESS_PATTERNS = {
    LIST_MINE: 'travel-agent.broker.access.list_mine',
    JOIN_REQUEST: 'travel-agent.broker.access.join_request',
    CHECK: 'travel-agent.broker.access.check',
    ADMIN_LIST: 'travel-agent.broker.access.admin_list',
    ADMIN_PENDING_COUNT: 'travel-agent.broker.access.pending_count',
    ADMIN_APPROVE: 'travel-agent.broker.access.approve',
    ADMIN_REJECT: 'travel-agent.broker.access.reject',
    ADMIN_UPDATE: 'travel-agent.broker.access.update',
    ADMIN_REVOKE: 'travel-agent.broker.access.revoke',
};
//# sourceMappingURL=broker-access.nats.js.map