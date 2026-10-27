"use strict";
/**
 * Broker (CTV) commission / withholding tax / payout NATS Contracts (BL-112)
 *
 * Handler: booking-service. Called by: api-gateway (broker-app + travel-agents/broker-payouts).
 * Thuế TNCN khấu trừ 10% hoa hồng chỉ áp cho CTV INDIVIDUAL; số liệu chốt snapshot trên commission record.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BROKER_COMMISSION_PATTERNS = void 0;
exports.BROKER_COMMISSION_PATTERNS = {
    SUMMARY: 'travel-agent.broker.commission.summary',
    PAYOUT_LIST_MINE: 'travel-agent.broker.payout.list_mine',
    PAYOUT_INFO_GET: 'travel-agent.broker.payout_info.get',
    PAYOUT_INFO_PUT: 'travel-agent.broker.payout_info.put',
    ADMIN_PAYOUT_LIST: 'travel-agent.broker.payout.admin_list',
    ADMIN_CLOSE_PERIOD: 'travel-agent.broker.payout.close_period',
    ADMIN_PAY: 'travel-agent.broker.payout.pay',
    ADMIN_WITHHOLDING_EXPORT: 'travel-agent.broker.payout.withholding_export',
    ADMIN_PAYOUT_INFO_VIEW: 'travel-agent.broker.payout_info.admin_view',
    ADMIN_REPORT: 'travel-agent.broker.report',
};
//# sourceMappingURL=broker-commission.nats.js.map