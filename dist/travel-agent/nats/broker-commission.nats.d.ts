/**
 * Broker (CTV) commission / withholding tax / payout NATS Contracts (BL-112)
 *
 * Handler: booking-service. Called by: api-gateway (broker-app + travel-agents/broker-payouts).
 * Thuế TNCN khấu trừ 10% hoa hồng chỉ áp cho CTV INDIVIDUAL; số liệu chốt snapshot trên commission record.
 */
export declare const BROKER_COMMISSION_PATTERNS: {
    readonly SUMMARY: "travel-agent.broker.commission.summary";
    readonly PAYOUT_LIST_MINE: "travel-agent.broker.payout.list_mine";
    readonly PAYOUT_INFO_GET: "travel-agent.broker.payout_info.get";
    readonly PAYOUT_INFO_PUT: "travel-agent.broker.payout_info.put";
    readonly ADMIN_PAYOUT_LIST: "travel-agent.broker.payout.admin_list";
    readonly ADMIN_CLOSE_PERIOD: "travel-agent.broker.payout.close_period";
    readonly ADMIN_PAY: "travel-agent.broker.payout.pay";
    readonly ADMIN_WITHHOLDING_EXPORT: "travel-agent.broker.payout.withholding_export";
    readonly ADMIN_PAYOUT_INFO_VIEW: "travel-agent.broker.payout_info.admin_view";
    readonly ADMIN_REPORT: "travel-agent.broker.report";
};
export interface BrokerMoney {
    gross: number;
    tax: number;
    net: number;
}
export interface BrokerCommissionSummaryNatsRequest {
    tenantId: string;
    travelAgentId: string;
    /** YYYY-MM (theo ngày trả phòng); bỏ trống = tháng hiện tại (giờ VN) */
    month?: string;
}
export interface BrokerCommissionItem {
    bookingId: string;
    bookingCode: string;
    guestName: string | null;
    checkOutDate: string;
    hotelId: string;
    /** EXPECTED (chưa trả phòng) | FINALIZED (đã chốt, chờ chi) | PAID | VOID */
    state: string;
    money: BrokerMoney;
}
export interface BrokerCommissionSummaryNatsResponseData {
    month: string;
    expected: BrokerMoney;
    finalized: BrokerMoney;
    paid: BrokerMoney;
    /** Có hoa hồng đã chốt/đã chi nhưng CTV chưa bổ sung thông tin nhận tiền */
    needsPayoutInfo: boolean;
    items: BrokerCommissionItem[];
}
export interface BrokerPayoutDto {
    id: string;
    hotelId: string;
    travelAgentId: string;
    travelAgentName?: string | null;
    period: string;
    bookingCount: number;
    gross: number;
    taxRate: number;
    tax: number;
    net: number;
    /** PENDING | PAID */
    status: string;
    paymentReference: string | null;
    paidAt: string | null;
    createdAt: string;
    /** CTV chưa đủ thông tin nhận tiền → không ghi nhận chi được */
    missingPayoutInfo?: boolean;
}
export interface BrokerPayoutListMineNatsRequest {
    tenantId: string;
    travelAgentId: string;
    page?: number;
    limit?: number;
}
export interface BrokerPayoutListNatsResponseData {
    data: BrokerPayoutDto[];
    total: number;
    page: number;
    limit: number;
}
export interface BrokerPayoutInfoDto {
    fullName: string;
    /** Đã che: chỉ 4 số cuối */
    idNumberMasked: string;
    personalTaxCode: string | null;
    bankName: string;
    bankAccountMasked: string;
    bankAccountHolder: string;
    completedAt: string;
}
export interface BrokerPayoutInfoGetNatsRequest {
    tenantId: string;
    travelAgentId: string;
}
export interface BrokerPayoutInfoPutNatsRequest {
    tenantId: string;
    travelAgentId: string;
    fullName: string;
    idNumber: string;
    personalTaxCode?: string;
    bankName: string;
    bankAccount: string;
    bankAccountHolder: string;
    consent: boolean;
}
export interface BrokerPayoutAdminListNatsRequest {
    tenantId: string;
    hotelId?: string;
    period?: string;
    status?: string;
    travelAgentId?: string;
    page?: number;
    limit?: number;
    /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
    scopeHotelIds?: string[];
}
export interface BrokerClosePeriodNatsRequest {
    tenantId: string;
    hotelId?: string;
    /** YYYY-MM */
    period: string;
    decidedBy: string;
    /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
    scopeHotelIds?: string[];
}
/** Bản ghi hoa hồng muộn của kỳ đã chi (PAID): chốt kỳ bỏ qua, vẫn PENDING, kế toán xử lý tay */
export interface BrokerSkippedCommissionRecord {
    recordId: string;
    bookingId: string;
    bookingCode: string;
    travelAgentId: string;
    hotelId: string;
    /** YYYY-MM */
    period: string;
}
export interface BrokerClosePeriodNatsResponseData {
    period: string;
    payoutsCreated: number;
    recordsClosed: number;
    gross: number;
    tax: number;
    net: number;
    /** Số bản ghi muộn của kỳ đã PAID bị bỏ qua (không đổi khoản chi) */
    recordsSkipped: number;
    skippedRecords: BrokerSkippedCommissionRecord[];
}
export interface BrokerPayoutPayNatsRequest {
    tenantId: string;
    payoutId: string;
    scopeHotelId?: string;
    paymentReference: string;
    paidBy: string;
    /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
    scopeHotelIds?: string[];
}
export interface BrokerWithholdingExportNatsRequest {
    tenantId: string;
    hotelId?: string;
    period: string;
    requestedBy: string;
    /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
    scopeHotelIds?: string[];
}
export interface BrokerWithholdingRow {
    agentCode: string;
    fullName: string;
    idNumber: string;
    personalTaxCode: string | null;
    hotelId: string;
    period: string;
    gross: number;
    taxRate: number;
    tax: number;
    net: number;
    status: string;
    paymentReference: string | null;
}
export interface BrokerPayoutInfoAdminViewNatsRequest {
    tenantId: string;
    travelAgentId: string;
    requestedBy: string;
    /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
    scopeHotelIds?: string[];
}
export interface BrokerPayoutInfoAdminDto {
    fullName: string;
    idNumber: string;
    personalTaxCode: string | null;
    bankName: string;
    bankAccount: string;
    bankAccountHolder: string;
    completedAt: string;
}
/** BL-120: báo cáo theo CTV (booking có ngày nhận phòng trong kỳ) */
export interface BrokerReportNatsRequest {
    tenantId: string;
    hotelId?: string;
    /** YYYY-MM */
    period: string;
    /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
    scopeHotelIds?: string[];
}
export interface BrokerReportRow {
    travelAgentId: string;
    agentCode: string;
    agentName: string;
    status: string;
    /** Booking không huỷ/no-show */
    bookings: number;
    cancelled: number;
    /** cancelled / (bookings + cancelled), 0..1 */
    cancelRate: number;
    /** Tổng gộp của booking không huỷ */
    revenue: number;
    /** Hoa hồng dự kiến (booking chưa trả phòng, trước thuế) */
    commissionExpected: number;
    /** Đã chốt, chờ chi (trước thuế) */
    commissionFinalized: number;
    /** Đã chi (trước thuế) */
    commissionPaid: number;
}
//# sourceMappingURL=broker-commission.nats.d.ts.map