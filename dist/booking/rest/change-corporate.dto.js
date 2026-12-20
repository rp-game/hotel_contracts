"use strict";
/**
 * Change Corporate REST DTO (BL-256)
 * Body của POST /bookings/:id/change-corporate và /bookings/:id/change-corporate/preview.
 * bookingId lấy từ @Param; tenantId/hotelId/userId/userName auto-inject từ JWT ở gateway.
 */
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
exports.ChangeCorporateResultDto = exports.ChangeCorporateCompanyDto = exports.ChangeCorporateRoomResultDto = exports.ChangeCorporateDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class ChangeCorporateDto {
    hotelId;
    newCorporateId;
    reason;
    creditLimitOverride;
    creditLimitOverrideReason;
}
exports.ChangeCorporateDto = ChangeCorporateDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Khách sạn của đặt phòng (người dùng cấp chuỗi có JWT hotelId rỗng thì gửi hotelId đang chọn)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], ChangeCorporateDto.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Công ty mới (sales_corporate_accounts.id). Bỏ trống/null = bỏ công ty (về khách đi lẻ).', nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", Object)
], ChangeCorporateDto.prototype, "newCorporateId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Lý do đổi công ty (bắt buộc khi đổi thật, tối đa 500 ký tự)', maxLength: 500 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], ChangeCorporateDto.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Ghi đè hạn mức công nợ khi vượt (kèm lý do)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ChangeCorporateDto.prototype, "creditLimitOverride", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Lý do ghi đè hạn mức (tối đa 500 ký tự)', maxLength: 500 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], ChangeCorporateDto.prototype, "creditLimitOverrideReason", void 0);
class ChangeCorporateRoomResultDto {
    bookingRoomId;
    roomNumber;
    roomTypeName;
    ratePlanChanged;
    keptOwnRatePlan;
    oldRatePlanId;
    newRatePlanId;
    oldTotal;
    newTotal;
}
exports.ChangeCorporateRoomResultDto = ChangeCorporateRoomResultDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ChangeCorporateRoomResultDto.prototype, "bookingRoomId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: String }),
    __metadata("design:type", Object)
], ChangeCorporateRoomResultDto.prototype, "roomNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: String }),
    __metadata("design:type", Object)
], ChangeCorporateRoomResultDto.prototype, "roomTypeName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Phòng được chuyển sang gói giá của công ty mới (hoặc về giá mặc định khi bỏ công ty)' }),
    __metadata("design:type", Boolean)
], ChangeCorporateRoomResultDto.prototype, "ratePlanChanged", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Phòng dùng gói giá do người dùng chọn nên giữ nguyên' }),
    __metadata("design:type", Boolean)
], ChangeCorporateRoomResultDto.prototype, "keptOwnRatePlan", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: String }),
    __metadata("design:type", Object)
], ChangeCorporateRoomResultDto.prototype, "oldRatePlanId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: String }),
    __metadata("design:type", Object)
], ChangeCorporateRoomResultDto.prototype, "newRatePlanId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ChangeCorporateRoomResultDto.prototype, "oldTotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ChangeCorporateRoomResultDto.prototype, "newTotal", void 0);
class ChangeCorporateCompanyDto {
    id;
    name;
}
exports.ChangeCorporateCompanyDto = ChangeCorporateCompanyDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ChangeCorporateCompanyDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: String }),
    __metadata("design:type", Object)
], ChangeCorporateCompanyDto.prototype, "name", void 0);
class ChangeCorporateResultDto {
    dryRun;
    bookingId;
    bookingCode;
    oldCorporate;
    newCorporate;
    source;
    totals;
    rooms;
    credit;
    einvoice;
    overpaid;
    warnings;
    warningCodes;
}
exports.ChangeCorporateResultDto = ChangeCorporateResultDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'true = xem trước (không ghi)' }),
    __metadata("design:type", Boolean)
], ChangeCorporateResultDto.prototype, "dryRun", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ChangeCorporateResultDto.prototype, "bookingId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ChangeCorporateResultDto.prototype, "bookingCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: () => ChangeCorporateCompanyDto }),
    __metadata("design:type", Object)
], ChangeCorporateResultDto.prototype, "oldCorporate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: () => ChangeCorporateCompanyDto }),
    __metadata("design:type", Object)
], ChangeCorporateResultDto.prototype, "newCorporate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Nguồn đặt phòng cũ/mới', example: { old: 'DIRECT', new: 'CORPORATE' } }),
    __metadata("design:type", Object)
], ChangeCorporateResultDto.prototype, "source", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tổng tiền cũ/mới (net) và gross cũ/mới' }),
    __metadata("design:type", Object)
], ChangeCorporateResultDto.prototype, "totals", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => [ChangeCorporateRoomResultDto] }),
    __metadata("design:type", Array)
], ChangeCorporateResultDto.prototype, "rooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, description: 'Kiểm hạn mức công ty mới (null khi bỏ công ty)' }),
    __metadata("design:type", Object)
], ChangeCorporateResultDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Hóa đơn điện tử của đặt phòng' }),
    __metadata("design:type", Object)
], ChangeCorporateResultDto.prototype, "einvoice", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, description: 'Đã thu nhiều hơn tổng mới (không tự hoàn tiền)' }),
    __metadata("design:type", Object)
], ChangeCorporateResultDto.prototype, "overpaid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    __metadata("design:type", Array)
], ChangeCorporateResultDto.prototype, "warnings", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String], description: 'Mã cảnh báo tương ứng (COMPANY_HAS_NO_RATE_PLAN, KEPT_OWN_RATE_PLAN, EINVOICE_DRAFTS, OVERPAID)' }),
    __metadata("design:type", Array)
], ChangeCorporateResultDto.prototype, "warningCodes", void 0);
//# sourceMappingURL=change-corporate.dto.js.map