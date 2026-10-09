"use strict";
/**
 * Get Available Rooms NATS Contract
 *
 * NATS Pattern: room-move.get-available-rooms
 * Handler: booking-service
 * Called by: api-gateway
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
exports.GetAvailableRoomsForMoveRequest = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class GetAvailableRoomsForMoveRequest {
    bookingId;
    tenantId;
    hotelId;
    moveType;
    maxRateDifference;
    limit;
    emergency;
    fromTime;
    bookingRoomId;
}
exports.GetAvailableRoomsForMoveRequest = GetAvailableRoomsForMoveRequest;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Booking ID to find alternative rooms for' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GetAvailableRoomsForMoveRequest.prototype, "bookingId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tenant ID' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GetAvailableRoomsForMoveRequest.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Hotel ID' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], GetAvailableRoomsForMoveRequest.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Type of move filter' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetAvailableRoomsForMoveRequest.prototype, "moveType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Maximum rate difference' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetAvailableRoomsForMoveRequest.prototype, "maxRateDifference", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Maximum number of rooms to return' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetAvailableRoomsForMoveRequest.prototype, "limit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether this is an emergency request' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], GetAvailableRoomsForMoveRequest.prototype, "emergency", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Mốc giờ chuyển hiệu lực từ (ISO datetime). Chỉ tìm phòng trống TỪ mốc này trở đi ' +
            '(không phải cả kỳ lưu trú) — vd khách cũ trả phòng trước mốc này không còn coi là bận. ' +
            'Bỏ trống = mặc định max(giờ nhận phòng gốc của booking, hiện tại).',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], GetAvailableRoomsForMoveRequest.prototype, "fromTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID booking_room (slot) cần chuyển. Có → phòng nguồn/loại phòng/ngày ra lấy theo slot này; ' +
            'bỏ trống → lấy theo phòng header của booking (booking 1 phòng).',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], GetAvailableRoomsForMoveRequest.prototype, "bookingRoomId", void 0);
//# sourceMappingURL=get-available-rooms.nats.js.map