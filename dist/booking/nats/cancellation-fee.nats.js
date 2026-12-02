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
exports.BookingCancellationFeeDto = void 0;
/**
 * BL-223: phí hủy — bản ghi riêng gắn booking đã huỷ.
 *
 * Patterns (handler: booking-service, caller: api-gateway):
 * - booking.cancellation_fee.list    → BookingCancellationFeeDto[] của một booking
 * - booking.cancellation_fee.set     → ghi mới/sửa phí (role sửa phí hủy)
 * - booking.cancellation_fee.delete  → xoá phí (role sửa phí hủy)
 */
const swagger_1 = require("@nestjs/swagger");
class BookingCancellationFeeDto {
    id;
    bookingId;
    bookingRoomId;
    roomNumber;
    inputAmount;
    priceInputMode;
    netAmount;
    taxAmount;
    grossAmount;
    recognizedDate;
    createdBy;
    updatedBy;
    createdAt;
    updatedAt;
}
exports.BookingCancellationFeeDto = BookingCancellationFeeDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], BookingCancellationFeeDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], BookingCancellationFeeDto.prototype, "bookingId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, description: 'null = huỷ cả booking; có giá trị = phí của MỘT phòng huỷ lẻ (booking_rooms.id)' }),
    __metadata("design:type", Object)
], BookingCancellationFeeDto.prototype, "bookingRoomId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, description: 'Số phòng của phòng huỷ lẻ' }),
    __metadata("design:type", Object)
], BookingCancellationFeeDto.prototype, "roomNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Số tiền đã nhập (trước/sau VAT tuỳ priceInputMode)' }),
    __metadata("design:type", Number)
], BookingCancellationFeeDto.prototype, "inputAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['pre_tax', 'post_tax'] }),
    __metadata("design:type", String)
], BookingCancellationFeeDto.prototype, "priceInputMode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], BookingCancellationFeeDto.prototype, "netAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], BookingCancellationFeeDto.prototype, "taxAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], BookingCancellationFeeDto.prototype, "grossAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Ngày ghi nhận doanh thu (YYYY-MM-DD) = ngày huỷ' }),
    __metadata("design:type", String)
], BookingCancellationFeeDto.prototype, "recognizedDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], BookingCancellationFeeDto.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], BookingCancellationFeeDto.prototype, "updatedBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], BookingCancellationFeeDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], BookingCancellationFeeDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=cancellation-fee.nats.js.map