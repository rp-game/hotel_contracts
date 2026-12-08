import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * BL-226 — gạch công nợ B2B (bảng kê + phân bổ). Mọi request mang tenantId + hotelId (gateway đã kiểm quyền khách sạn).
 *
 * NATS patterns: ar-open-items.list, ar-statement.create|get|list|add-lines|remove-lines|issue|cancel|note,
 *                ar-payment.record, ar-payment.reverse, ar-payment.list, ar-allocation.create|void, ar-unallocated.list, ar-booking.outstanding
 */

export type ArStatementStatus = 'DRAFT' | 'ISSUED' | 'PARTIALLY_PAID' | 'PAID' | 'CANCELLED';

export class ArSettlementActor {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() userId: string;
  @ApiPropertyOptional() userName?: string;
}

export class ArAllocationItemNats {
  @ApiProperty() chargeTxId: string;
  @ApiProperty() amount: number;
}

export class ListArOpenItemsNatsRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiPropertyOptional() corporateAccountId?: string;
  @ApiPropertyOptional() dateFrom?: string;
  @ApiPropertyOptional() dateTo?: string;
  /** NOT_IN_STATEMENT | IN_STATEMENT | ALL (mặc định ALL) */
  @ApiPropertyOptional() statementState?: 'NOT_IN_STATEMENT' | 'IN_STATEMENT' | 'ALL';
  /** Gồm cả booking chưa trả phòng (mặc định false: chỉ CHECKED_OUT/COMPLETED/DEPARTED) */
  @ApiPropertyOptional() includeInStay?: boolean;
  @ApiPropertyOptional() search?: string;
  @ApiPropertyOptional() page?: number;
  @ApiPropertyOptional() limit?: number;
}

export class CreateArStatementNatsRequest extends ArSettlementActor {
  @ApiProperty() corporateAccountId: string;
  @ApiPropertyOptional() periodFrom?: string;
  @ApiPropertyOptional() periodTo?: string;
  /** Chọn tay các dòng nợ; bỏ trống thì lấy theo khoảng ngày (mọi dòng mở chưa vào bảng kê nào). */
  @ApiPropertyOptional({ type: [String] }) chargeTxIds?: string[];
  @ApiPropertyOptional() includeInStay?: boolean;
  @ApiPropertyOptional() dueDate?: string;
  @ApiPropertyOptional() note?: string;
}

export class GetArStatementNatsRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() statementId: string;
}

export class ListArStatementsNatsRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiPropertyOptional() corporateAccountId?: string;
  @ApiPropertyOptional() status?: ArStatementStatus;
  @ApiPropertyOptional() page?: number;
  @ApiPropertyOptional() limit?: number;
}

export class ArStatementLinesNatsRequest extends ArSettlementActor {
  @ApiProperty() statementId: string;
  @ApiProperty({ type: [String] }) chargeTxIds: string[];
}

export class ArStatementActionNatsRequest extends ArSettlementActor {
  @ApiProperty() statementId: string;
  /** Bắt buộc khi hủy */
  @ApiPropertyOptional() reason?: string;
  /** Khóa lạc quan: version bảng kê client đang xem */
  @ApiPropertyOptional() version?: number;
}

/** Sửa ghi chú bảng kê (chỉ khi còn nháp, ≤500 ký tự; trống/null = xóa ghi chú) */
export class ArStatementNoteNatsRequest extends ArSettlementActor {
  @ApiProperty() statementId: string;
  @ApiPropertyOptional() note?: string | null;
}

export class RecordArPaymentNatsRequest extends ArSettlementActor {
  @ApiProperty() corporateAccountId: string;
  @ApiProperty() amount: number;
  @ApiProperty() transactionDate: string;
  /** BANK_TRANSFER | CASH | OTHER */
  @ApiProperty() paymentMethod: string;
  /** Số tham chiếu/nội dung chuyển khoản (bắt buộc với BANK_TRANSFER) */
  @ApiPropertyOptional() referenceNumber?: string;
  @ApiPropertyOptional() description?: string;
  /** Client sinh; gửi lại cùng khóa không nhân đôi */
  @ApiProperty() idempotencyKey: string;
  /** Gắn bảng kê: mặc định phân bổ cũ nhất trước trong bảng kê; truyền items để chọn tay */
  @ApiPropertyOptional() statementId?: string;
  @ApiPropertyOptional({ type: [ArAllocationItemNats] }) items?: ArAllocationItemNats[];
}

/** Đảo trọn một khoản thu: hủy mọi phân bổ của nó (nợ trả về) và ghi dòng sổ REVERSAL. */
export class ReverseArPaymentNatsRequest extends ArSettlementActor {
  @ApiProperty() paymentTxId: string;
  @ApiProperty() reason: string;
  /** Client sinh; gửi lại cùng khóa không đảo hai lần */
  @ApiProperty() idempotencyKey: string;
}

export class CreateArAllocationNatsRequest extends ArSettlementActor {
  @ApiProperty() creditTxId: string;
  @ApiPropertyOptional() statementId?: string;
  /** Bỏ trống → cũ nhất trước (trong bảng kê nếu có) */
  @ApiPropertyOptional({ type: [ArAllocationItemNats] }) items?: ArAllocationItemNats[];
}

export class VoidArAllocationNatsRequest extends ArSettlementActor {
  @ApiProperty() allocationId: string;
  @ApiProperty() reason: string;
}

export class ListArUnallocatedNatsRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiPropertyOptional() corporateAccountId?: string;
}

/** Danh sách khoản thu (PAYMENT) của khách sạn, kèm chưa phân bổ và trạng thái đã đảo */
export class ListArPaymentsNatsRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiPropertyOptional() corporateAccountId?: string;
  @ApiPropertyOptional() page?: number;
  @ApiPropertyOptional() limit?: number;
}

export class GetArBookingOutstandingNatsRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() bookingId: string;
}
