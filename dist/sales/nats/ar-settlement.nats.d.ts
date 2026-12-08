/**
 * BL-226 — gạch công nợ B2B (bảng kê + phân bổ). Mọi request mang tenantId + hotelId (gateway đã kiểm quyền khách sạn).
 *
 * NATS patterns: ar-open-items.list, ar-statement.create|get|list|add-lines|remove-lines|issue|cancel|note,
 *                ar-payment.record, ar-payment.reverse, ar-payment.list, ar-allocation.create|void, ar-unallocated.list, ar-booking.outstanding
 */
export type ArStatementStatus = 'DRAFT' | 'ISSUED' | 'PARTIALLY_PAID' | 'PAID' | 'CANCELLED';
export declare class ArSettlementActor {
    tenantId: string;
    hotelId: string;
    userId: string;
    userName?: string;
}
export declare class ArAllocationItemNats {
    chargeTxId: string;
    amount: number;
}
export declare class ListArOpenItemsNatsRequest {
    tenantId: string;
    hotelId: string;
    corporateAccountId?: string;
    dateFrom?: string;
    dateTo?: string;
    /** NOT_IN_STATEMENT | IN_STATEMENT | ALL (mặc định ALL) */
    statementState?: 'NOT_IN_STATEMENT' | 'IN_STATEMENT' | 'ALL';
    /** Gồm cả booking chưa trả phòng (mặc định false: chỉ CHECKED_OUT/COMPLETED/DEPARTED) */
    includeInStay?: boolean;
    search?: string;
    page?: number;
    limit?: number;
}
export declare class CreateArStatementNatsRequest extends ArSettlementActor {
    corporateAccountId: string;
    periodFrom?: string;
    periodTo?: string;
    /** Chọn tay các dòng nợ; bỏ trống thì lấy theo khoảng ngày (mọi dòng mở chưa vào bảng kê nào). */
    chargeTxIds?: string[];
    includeInStay?: boolean;
    dueDate?: string;
    note?: string;
}
export declare class GetArStatementNatsRequest {
    tenantId: string;
    hotelId: string;
    statementId: string;
}
export declare class ListArStatementsNatsRequest {
    tenantId: string;
    hotelId: string;
    corporateAccountId?: string;
    status?: ArStatementStatus;
    page?: number;
    limit?: number;
}
export declare class ArStatementLinesNatsRequest extends ArSettlementActor {
    statementId: string;
    chargeTxIds: string[];
}
export declare class ArStatementActionNatsRequest extends ArSettlementActor {
    statementId: string;
    /** Bắt buộc khi hủy */
    reason?: string;
    /** Khóa lạc quan: version bảng kê client đang xem */
    version?: number;
}
/** Sửa ghi chú bảng kê (chỉ khi còn nháp, ≤500 ký tự; trống/null = xóa ghi chú) */
export declare class ArStatementNoteNatsRequest extends ArSettlementActor {
    statementId: string;
    note?: string | null;
}
export declare class RecordArPaymentNatsRequest extends ArSettlementActor {
    corporateAccountId: string;
    amount: number;
    transactionDate: string;
    /** BANK_TRANSFER | CASH | OTHER */
    paymentMethod: string;
    /** Số tham chiếu/nội dung chuyển khoản (bắt buộc với BANK_TRANSFER) */
    referenceNumber?: string;
    description?: string;
    /** Client sinh; gửi lại cùng khóa không nhân đôi */
    idempotencyKey: string;
    /** Gắn bảng kê: mặc định phân bổ cũ nhất trước trong bảng kê; truyền items để chọn tay */
    statementId?: string;
    items?: ArAllocationItemNats[];
}
/** Đảo trọn một khoản thu: hủy mọi phân bổ của nó (nợ trả về) và ghi dòng sổ REVERSAL. */
export declare class ReverseArPaymentNatsRequest extends ArSettlementActor {
    paymentTxId: string;
    reason: string;
    /** Client sinh; gửi lại cùng khóa không đảo hai lần */
    idempotencyKey: string;
}
export declare class CreateArAllocationNatsRequest extends ArSettlementActor {
    creditTxId: string;
    statementId?: string;
    /** Bỏ trống → cũ nhất trước (trong bảng kê nếu có) */
    items?: ArAllocationItemNats[];
}
export declare class VoidArAllocationNatsRequest extends ArSettlementActor {
    allocationId: string;
    reason: string;
}
export declare class ListArUnallocatedNatsRequest {
    tenantId: string;
    hotelId: string;
    corporateAccountId?: string;
}
/** Danh sách khoản thu (PAYMENT) của khách sạn, kèm chưa phân bổ và trạng thái đã đảo */
export declare class ListArPaymentsNatsRequest {
    tenantId: string;
    hotelId: string;
    corporateAccountId?: string;
    page?: number;
    limit?: number;
}
export declare class GetArBookingOutstandingNatsRequest {
    tenantId: string;
    hotelId: string;
    bookingId: string;
}
//# sourceMappingURL=ar-settlement.nats.d.ts.map