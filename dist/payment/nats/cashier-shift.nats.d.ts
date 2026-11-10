/**
 * Cashier Shift NATS Contract
 *
 * NATS Patterns: cashier-shift.open, cashier-shift.close, cashier-shift.force-close,
 *                cashier-shift.find, cashier-shift.findById, cashier-shift.findActive
 * Handler: payment-service
 * Called by: api-gateway
 * Used by: managing cashier shifts for reception staff cash reconciliation
 */
import { NatsResponse } from '../../common/nats-response.interface';
/**
 * Cashier shift status
 */
export declare enum CashierShiftStatus {
    OPEN = "OPEN",
    CLOSED = "CLOSED",
    FORCE_CLOSED = "FORCE_CLOSED"
}
/**
 * Cashier shift type (time of day)
 */
export declare enum CashierShiftType {
    MORNING = "MORNING",
    AFTERNOON = "AFTERNOON",
    NIGHT = "NIGHT"
}
/**
 * NATS request to open a new cashier shift
 * Pattern: cashier-shift.open
 */
export interface ShiftTimeRange {
    start: string;
    end: string;
    label?: string;
}
export interface ShiftConfig {
    morning?: ShiftTimeRange;
    afternoon?: ShiftTimeRange;
    night?: ShiftTimeRange;
}
export interface OpenCashierShiftNatsRequest {
    tenantId: string;
    hotelId: string;
    staffId: string;
    staffName: string;
    openingBalance: number;
    notes?: string;
    timezone?: string;
    shiftConfig?: ShiftConfig;
}
/**
 * NATS request to close a cashier shift
 * Pattern: cashier-shift.close
 */
export interface CloseCashierShiftNatsRequest {
    tenantId: string;
    hotelId: string;
    shiftId: string;
    closingBalance: number;
    notes?: string;
    closedBy: string;
}
/**
 * NATS request to force-close a cashier shift (manager action)
 * Pattern: cashier-shift.force-close
 */
export interface ForceCloseCashierShiftNatsRequest {
    tenantId: string;
    hotelId: string;
    shiftId: string;
    closingBalance?: number;
    reason: string;
    closedBy: string;
}
/**
 * NATS request to get a cashier shift by ID
 * Pattern: cashier-shift.findById
 */
export interface GetCashierShiftNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
}
/**
 * NATS request to find cashier shifts with filters
 * Pattern: cashier-shift.find
 */
export interface FindCashierShiftsNatsRequest {
    tenantId: string;
    hotelId: string;
    staffId?: string;
    status?: CashierShiftStatus | string;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
}
/**
 * NATS request to get the active (OPEN) shift for a staff member
 * Pattern: cashier-shift.findActive
 */
export interface GetActiveCashierShiftNatsRequest {
    tenantId: string;
    hotelId: string;
    staffId: string;
}
/**
 * NATS request to get the closing info of the most recent closed shift of a hotel
 * Pattern: cashier-shift.lastClosing
 */
export interface GetLastClosingCashierShiftNatsRequest {
    tenantId: string;
    hotelId: string;
}
/**
 * NATS request to preview the expected balance / discrepancy of an OPEN shift
 * for a counted closing balance, without closing it
 * Pattern: cashier-shift.closePreview
 */
export interface PreviewCloseCashierShiftNatsRequest {
    tenantId: string;
    hotelId: string;
    shiftId: string;
    closingBalance: number;
}
/**
 * Foreign currency breakdown for a shift
 */
export interface CashierShiftCurrencyBreakdown {
    /** Original currency code (e.g. 'USD', 'EUR') */
    currency: string;
    /** Total original amount received in this currency */
    totalOriginalAmount: number;
    /** Equivalent VND amount (sum of amount field) */
    totalVndAmount: number;
    /** Number of transactions */
    count: number;
}
/**
 * Payment summary breakdown by method
 */
export interface CashierShiftPaymentSummary {
    method: string;
    count: number;
    total: number;
    /** Foreign currency breakdown (only present if multi-currency payments exist) */
    currencyBreakdown?: CashierShiftCurrencyBreakdown[];
}
/**
 * Cashier shift response data
 */
export interface CashierShiftData {
    id: string;
    tenantId: string;
    hotelId: string;
    staffId: string;
    staffName: string;
    shiftDate: string;
    shiftType: CashierShiftType | string;
    openedAt: string;
    closedAt?: string;
    openingBalance: number;
    closingBalance?: number;
    expectedBalance?: number;
    discrepancy?: number;
    status: CashierShiftStatus | string;
    notes?: string;
    closedBy?: string;
    forceCloseReason?: string;
    createdAt: string;
    updatedAt: string;
}
/**
 * Cashier shift detail data with payment summary
 */
export interface CashierShiftDetailData extends CashierShiftData {
    paymentSummary: CashierShiftPaymentSummary[];
    totalCashPayments: number;
    totalPaymentsCount: number;
}
/**
 * Cash transaction summary breakdown by direction + category (for shift report)
 */
export interface CashierShiftCashTransactionSummary {
    direction: string;
    category: string;
    count: number;
    total: number;
}
/**
 * Single line in the combined shift transaction ledger (payments + thu/chi ngoài)
 */
export interface CashierShiftLedgerEntry {
    type: 'PAYMENT' | 'CASH_TRANSACTION';
    id: string;
    time: string;
    method?: string;
    direction?: string;
    category?: string;
    amount: number;
    description: string;
    performedByName?: string;
}
/**
 * NATS request to get a full shift report (for handover/biên bản bàn giao)
 * Pattern: cashier-shift.report
 */
export interface GetCashierShiftReportNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
}
/**
 * Full shift report data — everything needed for the handover document
 */
export interface CashierShiftReportData extends CashierShiftDetailData {
    cashTransactionSummary: CashierShiftCashTransactionSummary[];
    totalCashIn: number;
    totalCashOut: number;
    ledger: CashierShiftLedgerEntry[];
}
export type OpenCashierShiftNatsResponse = NatsResponse<CashierShiftData>;
export type CloseCashierShiftNatsResponse = NatsResponse<CashierShiftData>;
export type ForceCloseCashierShiftNatsResponse = NatsResponse<CashierShiftData>;
export type GetCashierShiftNatsResponse = NatsResponse<CashierShiftDetailData>;
export type FindCashierShiftsNatsResponse = NatsResponse<CashierShiftData[]>;
export type GetActiveCashierShiftNatsResponse = NatsResponse<CashierShiftData | null>;
export type GetCashierShiftReportNatsResponse = NatsResponse<CashierShiftReportData>;
/**
 * Closing info of the most recent closed shift (closingBalance not null); null if the hotel has none
 */
export interface LastClosingCashierShiftData {
    shiftId: string;
    shiftType: string;
    staffName: string;
    closedAt: string;
    closingBalance: number;
}
/**
 * Result of previewing a close: expected balance and discrepancy (closingBalance - expectedBalance)
 */
export interface CloseCashierShiftPreviewData {
    expectedBalance: number;
    discrepancy: number;
}
export type GetLastClosingCashierShiftNatsResponse = NatsResponse<LastClosingCashierShiftData | null>;
export type PreviewCloseCashierShiftNatsResponse = NatsResponse<CloseCashierShiftPreviewData>;
//# sourceMappingURL=cashier-shift.nats.d.ts.map