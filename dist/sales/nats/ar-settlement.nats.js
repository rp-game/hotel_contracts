"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetArBookingOutstandingNatsRequest = exports.ListArPaymentsNatsRequest = exports.ListArUnallocatedNatsRequest = exports.VoidArAllocationNatsRequest = exports.CreateArAllocationNatsRequest = exports.ReverseArPaymentNatsRequest = exports.RecordArPaymentNatsRequest = exports.ArStatementNoteNatsRequest = exports.ArStatementActionNatsRequest = exports.ArStatementLinesNatsRequest = exports.ListArStatementsNatsRequest = exports.GetArStatementNatsRequest = exports.CreateArStatementNatsRequest = exports.ListArOpenItemsNatsRequest = exports.ArAllocationItemNats = exports.ArSettlementActor = void 0;
const swagger_1 = require("@nestjs/swagger");
class ArSettlementActor {
    tenantId;
    hotelId;
    userId;
    userName;
}
exports.ArSettlementActor = ArSettlementActor;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ArSettlementActor.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ArSettlementActor.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ArSettlementActor.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ArSettlementActor.prototype, "userName", void 0);
class ArAllocationItemNats {
    chargeTxId;
    amount;
}
exports.ArAllocationItemNats = ArAllocationItemNats;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ArAllocationItemNats.prototype, "chargeTxId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ArAllocationItemNats.prototype, "amount", void 0);
class ListArOpenItemsNatsRequest {
    tenantId;
    hotelId;
    corporateAccountId;
    dateFrom;
    dateTo;
    /** NOT_IN_STATEMENT | IN_STATEMENT | ALL (mặc định ALL) */
    statementState;
    /** Gồm cả booking chưa trả phòng (mặc định false: chỉ CHECKED_OUT/COMPLETED/DEPARTED) */
    includeInStay;
    search;
    page;
    limit;
}
exports.ListArOpenItemsNatsRequest = ListArOpenItemsNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ListArOpenItemsNatsRequest.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ListArOpenItemsNatsRequest.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ListArOpenItemsNatsRequest.prototype, "corporateAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ListArOpenItemsNatsRequest.prototype, "dateFrom", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ListArOpenItemsNatsRequest.prototype, "dateTo", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ListArOpenItemsNatsRequest.prototype, "statementState", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], ListArOpenItemsNatsRequest.prototype, "includeInStay", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ListArOpenItemsNatsRequest.prototype, "search", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], ListArOpenItemsNatsRequest.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], ListArOpenItemsNatsRequest.prototype, "limit", void 0);
class CreateArStatementNatsRequest extends ArSettlementActor {
    corporateAccountId;
    periodFrom;
    periodTo;
    /** Chọn tay các dòng nợ; bỏ trống thì lấy theo khoảng ngày (mọi dòng mở chưa vào bảng kê nào). */
    chargeTxIds;
    includeInStay;
    dueDate;
    note;
}
exports.CreateArStatementNatsRequest = CreateArStatementNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateArStatementNatsRequest.prototype, "corporateAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], CreateArStatementNatsRequest.prototype, "periodFrom", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], CreateArStatementNatsRequest.prototype, "periodTo", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    __metadata("design:type", Array)
], CreateArStatementNatsRequest.prototype, "chargeTxIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], CreateArStatementNatsRequest.prototype, "includeInStay", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], CreateArStatementNatsRequest.prototype, "dueDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], CreateArStatementNatsRequest.prototype, "note", void 0);
class GetArStatementNatsRequest {
    tenantId;
    hotelId;
    statementId;
}
exports.GetArStatementNatsRequest = GetArStatementNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetArStatementNatsRequest.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetArStatementNatsRequest.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetArStatementNatsRequest.prototype, "statementId", void 0);
class ListArStatementsNatsRequest {
    tenantId;
    hotelId;
    corporateAccountId;
    status;
    page;
    limit;
}
exports.ListArStatementsNatsRequest = ListArStatementsNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ListArStatementsNatsRequest.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ListArStatementsNatsRequest.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ListArStatementsNatsRequest.prototype, "corporateAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ListArStatementsNatsRequest.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], ListArStatementsNatsRequest.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], ListArStatementsNatsRequest.prototype, "limit", void 0);
class ArStatementLinesNatsRequest extends ArSettlementActor {
    statementId;
    chargeTxIds;
}
exports.ArStatementLinesNatsRequest = ArStatementLinesNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ArStatementLinesNatsRequest.prototype, "statementId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    __metadata("design:type", Array)
], ArStatementLinesNatsRequest.prototype, "chargeTxIds", void 0);
class ArStatementActionNatsRequest extends ArSettlementActor {
    statementId;
    /** Bắt buộc khi hủy */
    reason;
    /** Khóa lạc quan: version bảng kê client đang xem */
    version;
}
exports.ArStatementActionNatsRequest = ArStatementActionNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ArStatementActionNatsRequest.prototype, "statementId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ArStatementActionNatsRequest.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], ArStatementActionNatsRequest.prototype, "version", void 0);
/** Sửa ghi chú bảng kê (chỉ khi còn nháp, ≤500 ký tự; trống/null = xóa ghi chú) */
class ArStatementNoteNatsRequest extends ArSettlementActor {
    statementId;
    note;
}
exports.ArStatementNoteNatsRequest = ArStatementNoteNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ArStatementNoteNatsRequest.prototype, "statementId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], ArStatementNoteNatsRequest.prototype, "note", void 0);
class RecordArPaymentNatsRequest extends ArSettlementActor {
    corporateAccountId;
    amount;
    transactionDate;
    /** BANK_TRANSFER | CASH | OTHER */
    paymentMethod;
    /** Số tham chiếu/nội dung chuyển khoản (bắt buộc với BANK_TRANSFER) */
    referenceNumber;
    description;
    /** Client sinh; gửi lại cùng khóa không nhân đôi */
    idempotencyKey;
    /** Gắn bảng kê: mặc định phân bổ cũ nhất trước trong bảng kê; truyền items để chọn tay */
    statementId;
    items;
}
exports.RecordArPaymentNatsRequest = RecordArPaymentNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], RecordArPaymentNatsRequest.prototype, "corporateAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RecordArPaymentNatsRequest.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], RecordArPaymentNatsRequest.prototype, "transactionDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], RecordArPaymentNatsRequest.prototype, "paymentMethod", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], RecordArPaymentNatsRequest.prototype, "referenceNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], RecordArPaymentNatsRequest.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], RecordArPaymentNatsRequest.prototype, "idempotencyKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], RecordArPaymentNatsRequest.prototype, "statementId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [ArAllocationItemNats] }),
    __metadata("design:type", Array)
], RecordArPaymentNatsRequest.prototype, "items", void 0);
/** Đảo trọn một khoản thu: hủy mọi phân bổ của nó (nợ trả về) và ghi dòng sổ REVERSAL. */
class ReverseArPaymentNatsRequest extends ArSettlementActor {
    paymentTxId;
    reason;
    /** Client sinh; gửi lại cùng khóa không đảo hai lần */
    idempotencyKey;
}
exports.ReverseArPaymentNatsRequest = ReverseArPaymentNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ReverseArPaymentNatsRequest.prototype, "paymentTxId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ReverseArPaymentNatsRequest.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ReverseArPaymentNatsRequest.prototype, "idempotencyKey", void 0);
class CreateArAllocationNatsRequest extends ArSettlementActor {
    creditTxId;
    statementId;
    /** Bỏ trống → cũ nhất trước (trong bảng kê nếu có) */
    items;
}
exports.CreateArAllocationNatsRequest = CreateArAllocationNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateArAllocationNatsRequest.prototype, "creditTxId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], CreateArAllocationNatsRequest.prototype, "statementId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [ArAllocationItemNats] }),
    __metadata("design:type", Array)
], CreateArAllocationNatsRequest.prototype, "items", void 0);
class VoidArAllocationNatsRequest extends ArSettlementActor {
    allocationId;
    reason;
}
exports.VoidArAllocationNatsRequest = VoidArAllocationNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], VoidArAllocationNatsRequest.prototype, "allocationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], VoidArAllocationNatsRequest.prototype, "reason", void 0);
class ListArUnallocatedNatsRequest {
    tenantId;
    hotelId;
    corporateAccountId;
}
exports.ListArUnallocatedNatsRequest = ListArUnallocatedNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ListArUnallocatedNatsRequest.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ListArUnallocatedNatsRequest.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ListArUnallocatedNatsRequest.prototype, "corporateAccountId", void 0);
/** Danh sách khoản thu (PAYMENT) của khách sạn, kèm chưa phân bổ và trạng thái đã đảo */
class ListArPaymentsNatsRequest {
    tenantId;
    hotelId;
    corporateAccountId;
    page;
    limit;
}
exports.ListArPaymentsNatsRequest = ListArPaymentsNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ListArPaymentsNatsRequest.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ListArPaymentsNatsRequest.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ListArPaymentsNatsRequest.prototype, "corporateAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], ListArPaymentsNatsRequest.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], ListArPaymentsNatsRequest.prototype, "limit", void 0);
class GetArBookingOutstandingNatsRequest {
    tenantId;
    hotelId;
    bookingId;
}
exports.GetArBookingOutstandingNatsRequest = GetArBookingOutstandingNatsRequest;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetArBookingOutstandingNatsRequest.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetArBookingOutstandingNatsRequest.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetArBookingOutstandingNatsRequest.prototype, "bookingId", void 0);
//# sourceMappingURL=ar-settlement.nats.js.map