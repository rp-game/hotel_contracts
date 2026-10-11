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
export declare enum EmailSendingProvider {
    SMTP = "smtp",
    SENDGRID = "sendgrid"
}
export declare enum EmailSendingConfigSource {
    HOTEL = "hotel",
    CHAIN = "chain",
    NONE = "none"
}
export declare class SmtpConfigBodyDto {
    host: string;
    port: number;
    secure: boolean;
    user?: string;
    password?: string;
}
export declare class SendGridConfigBodyDto {
    apiKey?: string;
}
export declare class UpsertEmailSendingConfigBodyDto {
    hotelId?: string;
    provider: EmailSendingProvider;
    fromEmail: string;
    fromName?: string;
    isEnabled?: boolean;
    smtp?: SmtpConfigBodyDto;
    sendgrid?: SendGridConfigBodyDto;
}
export declare class SendTestEmailBodyDto {
    hotelId?: string;
    to: string;
}
export declare class SendEmailCampaignBodyDto {
    hotelId?: string;
}
export declare class SmtpConfigDto {
    host: string;
    port: number;
    secure: boolean;
    user?: string;
    hasPassword: boolean;
}
export declare class SendGridConfigDto {
    hasApiKey: boolean;
    apiKeyHint?: string;
}
export declare class EmailSendingConfigDto {
    id: string;
    tenantId: string;
    hotelId: string | null;
    provider: EmailSendingProvider;
    fromEmail: string;
    fromName: string | null;
    isEnabled: boolean;
    smtp?: SmtpConfigDto;
    sendgrid?: SendGridConfigDto;
    createdAt: string;
    updatedAt: string;
}
export declare class EffectiveEmailSendingConfigDto {
    source: EmailSendingConfigSource;
    config?: EmailSendingConfigDto;
}
export declare class SendTestEmailResultDto {
    messageId: string;
    status: string;
}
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
export type DeleteEmailSendingConfigNatsResponse = NatsResponse<{
    deleted: boolean;
}>;
export interface SendTestEmailNatsRequest extends SendTestEmailBodyDto {
    tenantId: string;
}
export type SendTestEmailNatsResponse = NatsResponse<SendTestEmailResultDto>;
//# sourceMappingURL=email-sending-config.nats.d.ts.map