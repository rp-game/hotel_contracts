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
exports.ARBySalesResponseDto = exports.ARBySalesItemDto = exports.AROverviewResponseDto = exports.AROverviewSummaryDto = exports.AROverviewItemDto = exports.AROverviewAgingDto = exports.CreditCheckResponseDto = exports.ARSummaryResponseDto = exports.ARSummaryAllHotelsDto = exports.AgingBreakdownDto = exports.ARTransactionListResponseDto = exports.ARTransactionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ARTransactionResponseDto {
    id;
    hotelId;
    corporateAccountId;
    bookingId;
    transactionType;
    amount;
    description;
    referenceNumber;
    dueDate;
    transactionDate;
    currency;
    createdBy;
    createdByName;
    createdAt;
}
exports.ARTransactionResponseDto = ARTransactionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "corporateAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "bookingId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARTransactionResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "referenceNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "dueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "transactionDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ARTransactionResponseDto.prototype, "createdByName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], ARTransactionResponseDto.prototype, "createdAt", void 0);
class ARTransactionListResponseDto {
    transactions;
    total;
    page;
    limit;
    totalPages;
}
exports.ARTransactionListResponseDto = ARTransactionListResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [ARTransactionResponseDto] }),
    __metadata("design:type", Array)
], ARTransactionListResponseDto.prototype, "transactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARTransactionListResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARTransactionListResponseDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARTransactionListResponseDto.prototype, "limit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARTransactionListResponseDto.prototype, "totalPages", void 0);
class AgingBreakdownDto {
    current;
    days30;
    days60;
    days90plus;
}
exports.AgingBreakdownDto = AgingBreakdownDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Current (0-30 days)' }),
    __metadata("design:type", Number)
], AgingBreakdownDto.prototype, "current", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '31-60 days' }),
    __metadata("design:type", Number)
], AgingBreakdownDto.prototype, "days30", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '61-90 days' }),
    __metadata("design:type", Number)
], AgingBreakdownDto.prototype, "days60", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '90+ days' }),
    __metadata("design:type", Number)
], AgingBreakdownDto.prototype, "days90plus", void 0);
/** BL-238: tổng mọi khách sạn của công ty (khi summary lọc theo 1 khách sạn) */
class ARSummaryAllHotelsDto {
    currentBalance;
    unallocated;
    aging;
}
exports.ARSummaryAllHotelsDto = ARSummaryAllHotelsDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARSummaryAllHotelsDto.prototype, "currentBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tiền chưa phân bổ (PAYMENT/ADJUSTMENT/WRITE_OFF chưa đảo − phân bổ ACTIVE)' }),
    __metadata("design:type", Number)
], ARSummaryAllHotelsDto.prototype, "unallocated", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: AgingBreakdownDto }),
    __metadata("design:type", AgingBreakdownDto)
], ARSummaryAllHotelsDto.prototype, "aging", void 0);
class ARSummaryResponseDto {
    corporateAccountId;
    companyName;
    creditLimit;
    currentBalance;
    pendingBookingsTotal;
    totalExposure;
    availableCredit;
    utilizationPercent;
    aging;
    hotelId;
    unallocated;
    allHotels;
    lastPaymentDate;
    lastPaymentAmount;
}
exports.ARSummaryResponseDto = ARSummaryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARSummaryResponseDto.prototype, "corporateAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARSummaryResponseDto.prototype, "companyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARSummaryResponseDto.prototype, "creditLimit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARSummaryResponseDto.prototype, "currentBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARSummaryResponseDto.prototype, "pendingBookingsTotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARSummaryResponseDto.prototype, "totalExposure", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARSummaryResponseDto.prototype, "availableCredit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARSummaryResponseDto.prototype, "utilizationPercent", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: AgingBreakdownDto, description: 'Nợ còn lại sau phân bổ theo tuổi từ ngày CHARGE; theo khách sạn nếu có hotelId, không thì toàn bộ' }),
    __metadata("design:type", AgingBreakdownDto)
], ARSummaryResponseDto.prototype, "aging", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Khách sạn đang lọc (currentBalance/aging/unallocated theo khách sạn này; credit/exposure vẫn theo cả công ty)' }),
    __metadata("design:type", String)
], ARSummaryResponseDto.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Tiền chưa phân bổ, hiện riêng ngoài các nhóm tuổi (BL-238)' }),
    __metadata("design:type", Number)
], ARSummaryResponseDto.prototype, "unallocated", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: ARSummaryAllHotelsDto, description: 'Chỉ có khi lọc theo hotelId: tổng mọi khách sạn' }),
    __metadata("design:type", ARSummaryAllHotelsDto)
], ARSummaryResponseDto.prototype, "allHotels", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ARSummaryResponseDto.prototype, "lastPaymentDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], ARSummaryResponseDto.prototype, "lastPaymentAmount", void 0);
class CreditCheckResponseDto {
    creditLimit;
    currentBalance;
    pendingBookingsTotal;
    totalExposure;
    newAmount;
    projectedExposure;
    exceedsLimit;
    availableCredit;
}
exports.CreditCheckResponseDto = CreditCheckResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CreditCheckResponseDto.prototype, "creditLimit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CreditCheckResponseDto.prototype, "currentBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CreditCheckResponseDto.prototype, "pendingBookingsTotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CreditCheckResponseDto.prototype, "totalExposure", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CreditCheckResponseDto.prototype, "newAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CreditCheckResponseDto.prototype, "projectedExposure", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], CreditCheckResponseDto.prototype, "exceedsLimit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CreditCheckResponseDto.prototype, "availableCredit", void 0);
/**
 * BL-238: nhóm tuổi nợ theo số ngày kể từ ngày CHARGE (nợ còn lại sau phân bổ).
 * Tên field giữ từ bản cũ: current = 0-30, days30 = 31-60, days60 = 61-90, days90 = TRÊN 90 ngày, over120 = không dùng (luôn 0).
 */
class AROverviewAgingDto {
    current;
    days30;
    days60;
    days90;
    over120;
}
exports.AROverviewAgingDto = AROverviewAgingDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: '0-30 ngày kể từ ngày CHARGE' }),
    __metadata("design:type", Number)
], AROverviewAgingDto.prototype, "current", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '31-60 ngày' }),
    __metadata("design:type", Number)
], AROverviewAgingDto.prototype, "days30", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: '61-90 ngày' }),
    __metadata("design:type", Number)
], AROverviewAgingDto.prototype, "days60", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Trên 90 ngày' }),
    __metadata("design:type", Number)
], AROverviewAgingDto.prototype, "days90", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Không dùng (luôn 0), giữ để tương thích' }),
    __metadata("design:type", Number)
], AROverviewAgingDto.prototype, "over120", void 0);
class AROverviewItemDto {
    partnerId;
    partnerName;
    partnerType;
    balance;
    overdueAmount;
    unallocated;
    lastTransactionDate;
    oldestUnpaidDate;
    salesPersonId;
    salesPersonName;
    agingBuckets;
}
exports.AROverviewItemDto = AROverviewItemDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], AROverviewItemDto.prototype, "partnerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], AROverviewItemDto.prototype, "partnerName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['CORPORATE', 'TRAVEL_AGENT'] }),
    __metadata("design:type", String)
], AROverviewItemDto.prototype, "partnerType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], AROverviewItemDto.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nợ còn lại của các CHARGE đã quá hạn (hạn bảng kê, hoặc due_date, hoặc ngày CHARGE + kỳ hạn)' }),
    __metadata("design:type", Number)
], AROverviewItemDto.prototype, "overdueAmount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Tiền chưa phân bổ của đối tác (riêng ngoài nhóm tuổi)' }),
    __metadata("design:type", Number)
], AROverviewItemDto.prototype, "unallocated", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], AROverviewItemDto.prototype, "lastTransactionDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], AROverviewItemDto.prototype, "oldestUnpaidDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], AROverviewItemDto.prototype, "salesPersonId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], AROverviewItemDto.prototype, "salesPersonName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: AROverviewAgingDto }),
    __metadata("design:type", AROverviewAgingDto)
], AROverviewItemDto.prototype, "agingBuckets", void 0);
class AROverviewSummaryDto {
    totalReceivable;
    totalOverdue;
    unallocated;
    partnerCount;
    aging;
}
exports.AROverviewSummaryDto = AROverviewSummaryDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], AROverviewSummaryDto.prototype, "totalReceivable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], AROverviewSummaryDto.prototype, "totalOverdue", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Tổng tiền chưa phân bổ' }),
    __metadata("design:type", Number)
], AROverviewSummaryDto.prototype, "unallocated", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], AROverviewSummaryDto.prototype, "partnerCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: AROverviewAgingDto }),
    __metadata("design:type", AROverviewAgingDto)
], AROverviewSummaryDto.prototype, "aging", void 0);
class AROverviewResponseDto {
    summary;
    items;
    total;
    page;
    limit;
}
exports.AROverviewResponseDto = AROverviewResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: AROverviewSummaryDto }),
    __metadata("design:type", AROverviewSummaryDto)
], AROverviewResponseDto.prototype, "summary", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [AROverviewItemDto] }),
    __metadata("design:type", Array)
], AROverviewResponseDto.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], AROverviewResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], AROverviewResponseDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], AROverviewResponseDto.prototype, "limit", void 0);
class ARBySalesItemDto {
    salesPersonId;
    salesPersonName;
    partnerCount;
    totalBalance;
    overdueAmount;
    overduePercent;
}
exports.ARBySalesItemDto = ARBySalesItemDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARBySalesItemDto.prototype, "salesPersonId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ARBySalesItemDto.prototype, "salesPersonName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARBySalesItemDto.prototype, "partnerCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARBySalesItemDto.prototype, "totalBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARBySalesItemDto.prototype, "overdueAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ARBySalesItemDto.prototype, "overduePercent", void 0);
class ARBySalesResponseDto {
    items;
}
exports.ARBySalesResponseDto = ARBySalesResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [ARBySalesItemDto] }),
    __metadata("design:type", Array)
], ARBySalesResponseDto.prototype, "items", void 0);
//# sourceMappingURL=ar-transaction-response.dto.js.map