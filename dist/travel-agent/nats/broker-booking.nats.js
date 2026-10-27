"use strict";
/**
 * Broker (CTV) booking NATS Contracts (BL-111)
 *
 * Handler: booking-service. Called by: api-gateway (broker-app, travel-agents/broker-cancel-requests).
 * Gateway tính báo giá + kiểm quyền; booking-service đi qua đúng luồng createBooking + tồn kho.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BROKER_BOOKING_PATTERNS = void 0;
exports.BROKER_BOOKING_PATTERNS = {
    CREATE: 'travel-agent.broker.booking.create',
    LIST: 'travel-agent.broker.booking.list',
    GET: 'travel-agent.broker.booking.get',
    CANCEL_REQUEST: 'travel-agent.broker.booking.cancel_request',
    ADMIN_CANCEL_LIST: 'travel-agent.broker.booking.admin_cancel_list',
    ADMIN_CANCEL_RESOLVE: 'travel-agent.broker.booking.admin_cancel_resolve',
};
//# sourceMappingURL=broker-booking.nats.js.map