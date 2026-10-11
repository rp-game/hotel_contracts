"use strict";
/**
 * Email Sending Config NATS/REST Contracts (BL-080)
 *
 * Cấu hình gửi email cho CRM marketing theo chain/hotel. hotelId null = cấp chain (tenant);
 * hotel có config riêng (enabled) thì dùng của hotel, không thì dùng của chain; chain không có thì CẤM gửi.
 *
 * Patterns:
 * - crm.email_sending_config.list      { tenantId }
 * - crm.email_sending_config.get       { tenantId, hotelId? }
 * - crm.email_sending_config.effective { tenantId, hotelId? }
 * - crm.email_sending_config.upsert    { tenantId, hotelId?, ...UpsertEmailSendingConfigBodyDto }
 * - crm.email_sending_config.delete    { tenantId, hotelId? }
 * - crm.email_sending_config.test      { tenantId, hotelId?, ...SendTestEmailBodyDto }
 *
 * Handler: crm-service (EmailSendingConfigController)
 * Called by: api-gateway (CrmController)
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
exports.SendTestEmailResultDto = exports.EffectiveEmailSendingConfigDto = exports.EmailSendingConfigDto = exports.SendGridConfigDto = exports.SmtpConfigDto = exports.SendEmailCampaignBodyDto = exports.SendTestEmailBodyDto = exports.UpsertEmailSendingConfigBodyDto = exports.SendGridConfigBodyDto = exports.SmtpConfigBodyDto = exports.EmailSendingConfigSource = exports.EmailSendingProvider = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
var EmailSendingProvider;
(function (EmailSendingProvider) {
    EmailSendingProvider["SMTP"] = "smtp";
    EmailSendingProvider["SENDGRID"] = "sendgrid";
})(EmailSendingProvider || (exports.EmailSendingProvider = EmailSendingProvider = {}));
var EmailSendingConfigSource;
(function (EmailSendingConfigSource) {
    EmailSendingConfigSource["HOTEL"] = "hotel";
    EmailSendingConfigSource["CHAIN"] = "chain";
    EmailSendingConfigSource["NONE"] = "none";
})(EmailSendingConfigSource || (exports.EmailSendingConfigSource = EmailSendingConfigSource = {}));
// ============= REQUEST (REST body) =============
class SmtpConfigBodyDto {
    host;
    port;
    secure;
    user;
    password;
}
exports.SmtpConfigBodyDto = SmtpConfigBodyDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'SMTP host' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], SmtpConfigBodyDto.prototype, "host", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'SMTP port', example: 587 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(65535),
    __metadata("design:type", Number)
], SmtpConfigBodyDto.prototype, "port", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'true = TLS ngay khi kết nối (thường port 465)' }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], SmtpConfigBodyDto.prototype, "secure", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'SMTP user (bỏ trống nếu server không cần auth)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SmtpConfigBodyDto.prototype, "user", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'SMTP password. Bỏ trống khi cập nhật = giữ nguyên password đã lưu' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SmtpConfigBodyDto.prototype, "password", void 0);
class SendGridConfigBodyDto {
    apiKey;
}
exports.SendGridConfigBodyDto = SendGridConfigBodyDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'SendGrid API key. Bỏ trống khi cập nhật = giữ nguyên key đã lưu' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SendGridConfigBodyDto.prototype, "apiKey", void 0);
class UpsertEmailSendingConfigBodyDto {
    hotelId;
    provider;
    fromEmail;
    fromName;
    isEnabled;
    smtp;
    sendgrid;
}
exports.UpsertEmailSendingConfigBodyDto = UpsertEmailSendingConfigBodyDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Hotel áp dụng config. Bỏ trống = config cấp chain',
        format: 'uuid',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], UpsertEmailSendingConfigBodyDto.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: EmailSendingProvider }),
    (0, class_validator_1.IsEnum)(EmailSendingProvider),
    __metadata("design:type", String)
], UpsertEmailSendingConfigBodyDto.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Địa chỉ gửi (From). Luôn dùng thay địa chỉ trong template khi gửi' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], UpsertEmailSendingConfigBodyDto.prototype, "fromEmail", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Tên hiển thị người gửi' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpsertEmailSendingConfigBodyDto.prototype, "fromName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Mặc định true' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpsertEmailSendingConfigBodyDto.prototype, "isEnabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: SmtpConfigBodyDto, description: 'Bắt buộc khi provider = smtp' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => SmtpConfigBodyDto),
    __metadata("design:type", SmtpConfigBodyDto)
], UpsertEmailSendingConfigBodyDto.prototype, "smtp", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: SendGridConfigBodyDto, description: 'Bắt buộc khi provider = sendgrid' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => SendGridConfigBodyDto),
    __metadata("design:type", SendGridConfigBodyDto)
], UpsertEmailSendingConfigBodyDto.prototype, "sendgrid", void 0);
class SendTestEmailBodyDto {
    hotelId;
    to;
}
exports.SendTestEmailBodyDto = SendTestEmailBodyDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Hotel cần thử. Bỏ trống = thử config cấp chain',
        format: 'uuid',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], SendTestEmailBodyDto.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Địa chỉ nhận email thử' }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], SendTestEmailBodyDto.prototype, "to", void 0);
class SendEmailCampaignBodyDto {
    hotelId;
}
exports.SendEmailCampaignBodyDto = SendEmailCampaignBodyDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Hotel gửi campaign — chọn config gửi email của hotel (không có thì dùng của chain)',
        format: 'uuid',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], SendEmailCampaignBodyDto.prototype, "hotelId", void 0);
// ============= RESPONSE =============
class SmtpConfigDto {
    host;
    port;
    secure;
    user;
    hasPassword;
}
exports.SmtpConfigDto = SmtpConfigDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SmtpConfigDto.prototype, "host", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], SmtpConfigDto.prototype, "port", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], SmtpConfigDto.prototype, "secure", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], SmtpConfigDto.prototype, "user", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Đã lưu password hay chưa (không trả password)' }),
    __metadata("design:type", Boolean)
], SmtpConfigDto.prototype, "hasPassword", void 0);
class SendGridConfigDto {
    hasApiKey;
    apiKeyHint;
}
exports.SendGridConfigDto = SendGridConfigDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Đã lưu API key hay chưa (không trả key)' }),
    __metadata("design:type", Boolean)
], SendGridConfigDto.prototype, "hasApiKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: '4 ký tự cuối của API key' }),
    __metadata("design:type", String)
], SendGridConfigDto.prototype, "apiKeyHint", void 0);
class EmailSendingConfigDto {
    id;
    tenantId;
    hotelId;
    provider;
    fromEmail;
    fromName;
    isEnabled;
    smtp;
    sendgrid;
    createdAt;
    updatedAt;
}
exports.EmailSendingConfigDto = EmailSendingConfigDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EmailSendingConfigDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EmailSendingConfigDto.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, description: 'null = config cấp chain' }),
    __metadata("design:type", Object)
], EmailSendingConfigDto.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: EmailSendingProvider }),
    __metadata("design:type", String)
], EmailSendingConfigDto.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EmailSendingConfigDto.prototype, "fromEmail", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    __metadata("design:type", Object)
], EmailSendingConfigDto.prototype, "fromName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], EmailSendingConfigDto.prototype, "isEnabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: SmtpConfigDto }),
    __metadata("design:type", SmtpConfigDto)
], EmailSendingConfigDto.prototype, "smtp", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: SendGridConfigDto }),
    __metadata("design:type", SendGridConfigDto)
], EmailSendingConfigDto.prototype, "sendgrid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EmailSendingConfigDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EmailSendingConfigDto.prototype, "updatedAt", void 0);
class EffectiveEmailSendingConfigDto {
    source;
    config;
}
exports.EffectiveEmailSendingConfigDto = EffectiveEmailSendingConfigDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: EmailSendingConfigSource,
        description: 'Config sẽ được dùng khi gửi: hotel | chain | none (chưa có — không gửi được)',
    }),
    __metadata("design:type", String)
], EffectiveEmailSendingConfigDto.prototype, "source", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: EmailSendingConfigDto }),
    __metadata("design:type", EmailSendingConfigDto)
], EffectiveEmailSendingConfigDto.prototype, "config", void 0);
class SendTestEmailResultDto {
    messageId;
    status;
}
exports.SendTestEmailResultDto = SendTestEmailResultDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SendTestEmailResultDto.prototype, "messageId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SendTestEmailResultDto.prototype, "status", void 0);
//# sourceMappingURL=email-sending-config.nats.js.map