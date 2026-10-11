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

import { NatsResponse } from '../../common';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum EmailSendingProvider {
  SMTP = 'smtp',
  SENDGRID = 'sendgrid',
}

export enum EmailSendingConfigSource {
  HOTEL = 'hotel',
  CHAIN = 'chain',
  NONE = 'none',
}

// ============= REQUEST (REST body) =============

export class SmtpConfigBodyDto {
  @ApiProperty({ description: 'SMTP host' })
  @IsString()
  @IsNotEmpty()
  host!: string;

  @ApiProperty({ description: 'SMTP port', example: 587 })
  @IsInt()
  @Min(1)
  @Max(65535)
  port!: number;

  @ApiProperty({ description: 'true = TLS ngay khi kết nối (thường port 465)' })
  @IsBoolean()
  secure!: boolean;

  @ApiPropertyOptional({ description: 'SMTP user (bỏ trống nếu server không cần auth)' })
  @IsOptional()
  @IsString()
  user?: string;

  @ApiPropertyOptional({ description: 'SMTP password. Bỏ trống khi cập nhật = giữ nguyên password đã lưu' })
  @IsOptional()
  @IsString()
  password?: string;
}

export class SendGridConfigBodyDto {
  @ApiPropertyOptional({ description: 'SendGrid API key. Bỏ trống khi cập nhật = giữ nguyên key đã lưu' })
  @IsOptional()
  @IsString()
  apiKey?: string;
}

export class UpsertEmailSendingConfigBodyDto {
  @ApiPropertyOptional({
    description: 'Hotel áp dụng config. Bỏ trống = config cấp chain',
    format: 'uuid',
  })
  @IsOptional()
  @IsUUID()
  hotelId?: string;

  @ApiProperty({ enum: EmailSendingProvider })
  @IsEnum(EmailSendingProvider)
  provider!: EmailSendingProvider;

  @ApiProperty({ description: 'Địa chỉ gửi (From). Luôn dùng thay địa chỉ trong template khi gửi' })
  @IsEmail()
  fromEmail!: string;

  @ApiPropertyOptional({ description: 'Tên hiển thị người gửi' })
  @IsOptional()
  @IsString()
  fromName?: string;

  @ApiPropertyOptional({ description: 'Mặc định true' })
  @IsOptional()
  @IsBoolean()
  isEnabled?: boolean;

  @ApiPropertyOptional({ type: SmtpConfigBodyDto, description: 'Bắt buộc khi provider = smtp' })
  @IsOptional()
  @ValidateNested()
  @Type(() => SmtpConfigBodyDto)
  smtp?: SmtpConfigBodyDto;

  @ApiPropertyOptional({ type: SendGridConfigBodyDto, description: 'Bắt buộc khi provider = sendgrid' })
  @IsOptional()
  @ValidateNested()
  @Type(() => SendGridConfigBodyDto)
  sendgrid?: SendGridConfigBodyDto;
}

export class SendTestEmailBodyDto {
  @ApiPropertyOptional({
    description: 'Hotel cần thử. Bỏ trống = thử config cấp chain',
    format: 'uuid',
  })
  @IsOptional()
  @IsUUID()
  hotelId?: string;

  @ApiProperty({ description: 'Địa chỉ nhận email thử' })
  @IsEmail()
  to!: string;
}

export class SendEmailCampaignBodyDto {
  @ApiPropertyOptional({
    description: 'Hotel gửi campaign — chọn config gửi email của hotel (không có thì dùng của chain)',
    format: 'uuid',
  })
  @IsOptional()
  @IsUUID()
  hotelId?: string;
}

// ============= RESPONSE =============

export class SmtpConfigDto {
  @ApiProperty() host!: string;
  @ApiProperty() port!: number;
  @ApiProperty() secure!: boolean;
  @ApiPropertyOptional() user?: string;
  @ApiProperty({ description: 'Đã lưu password hay chưa (không trả password)' }) hasPassword!: boolean;
}

export class SendGridConfigDto {
  @ApiProperty({ description: 'Đã lưu API key hay chưa (không trả key)' }) hasApiKey!: boolean;
  @ApiPropertyOptional({ description: '4 ký tự cuối của API key' }) apiKeyHint?: string;
}

export class EmailSendingConfigDto {
  @ApiProperty() id!: string;
  @ApiProperty() tenantId!: string;
  @ApiPropertyOptional({ nullable: true, description: 'null = config cấp chain' }) hotelId!: string | null;
  @ApiProperty({ enum: EmailSendingProvider }) provider!: EmailSendingProvider;
  @ApiProperty() fromEmail!: string;
  @ApiPropertyOptional({ nullable: true }) fromName!: string | null;
  @ApiProperty() isEnabled!: boolean;
  @ApiPropertyOptional({ type: SmtpConfigDto }) smtp?: SmtpConfigDto;
  @ApiPropertyOptional({ type: SendGridConfigDto }) sendgrid?: SendGridConfigDto;
  @ApiProperty() createdAt!: string;
  @ApiProperty() updatedAt!: string;
}

export class EffectiveEmailSendingConfigDto {
  @ApiProperty({
    enum: EmailSendingConfigSource,
    description: 'Config sẽ được dùng khi gửi: hotel | chain | none (chưa có — không gửi được)',
  })
  source!: EmailSendingConfigSource;

  @ApiPropertyOptional({ type: EmailSendingConfigDto })
  config?: EmailSendingConfigDto;
}

export class SendTestEmailResultDto {
  @ApiProperty() messageId!: string;
  @ApiProperty() status!: string;
}

// ============= NATS REQUEST/RESPONSE =============

export interface ListEmailSendingConfigsNatsRequest {
  tenantId: string;
}
export type ListEmailSendingConfigsNatsResponse = NatsResponse<EmailSendingConfigDto[]>;

export interface GetEmailSendingConfigNatsRequest {
  tenantId: string;
  hotelId?: string;
}
export type GetEmailSendingConfigNatsResponse = NatsResponse<EmailSendingConfigDto | null>;

export interface GetEffectiveEmailSendingConfigNatsRequest {
  tenantId: string;
  hotelId?: string;
}
export type GetEffectiveEmailSendingConfigNatsResponse = NatsResponse<EffectiveEmailSendingConfigDto>;

export interface UpsertEmailSendingConfigNatsRequest extends UpsertEmailSendingConfigBodyDto {
  tenantId: string;
}
export type UpsertEmailSendingConfigNatsResponse = NatsResponse<EmailSendingConfigDto>;

export interface DeleteEmailSendingConfigNatsRequest {
  tenantId: string;
  hotelId?: string;
}
export type DeleteEmailSendingConfigNatsResponse = NatsResponse<{ deleted: boolean }>;

export interface SendTestEmailNatsRequest extends SendTestEmailBodyDto {
  tenantId: string;
}
export type SendTestEmailNatsResponse = NatsResponse<SendTestEmailResultDto>;
