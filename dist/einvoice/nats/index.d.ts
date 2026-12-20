/**
 * E-Invoice Domain NATS Message Contracts
 *
 * Patterns:
 * - einvoice.create
 * - einvoice.create_from_invoice
 * - einvoice.update
 * - einvoice.issue
 * - einvoice.delete
 * - einvoice.find_all
 * - einvoice.find_one
 * - einvoice.get_pdf
 * - einvoice.get_html
 * - einvoice.provider_config.save
 * - einvoice.provider_config.get
 *
 * Handler: payment-service (einvoice module)
 */
import { NatsResponse, NatsPaginatedResponse } from '../../common/nats-response.interface';
import { EInvoiceStatus, CustomerType, InvoicePaymentMethod, ProviderType, EInvoiceAction, EInvoiceCheckoutMode } from '../enums';
/**
 * Input item for create/update requests (computed fields optional — service calculates them)
 */
export declare class EInvoiceItemInput {
    orderBy: number;
    code?: string;
    name: string;
    unit?: string;
    quantity: number;
    unitPrice: number;
    vatRate: number;
    discount?: number;
}
/**
 * Full item data with computed fields (for responses)
 */
export declare class EInvoiceItemData extends EInvoiceItemInput {
    subtotal: number;
    vatAmount: number;
    total: number;
    discountAmount?: number;
}
export declare class EInvoiceHistoryData {
    id: string;
    action: EInvoiceAction;
    performedBy?: string;
    performedByName?: string;
    details?: any;
    createdAt: string;
}
export declare class EInvoiceData {
    id: string;
    tenantId: string;
    hotelId: string;
    invoiceId?: string;
    invoiceCode: string;
    status: EInvoiceStatus;
    providerType: ProviderType;
    providerFkey: string;
    providerKey?: string;
    invoiceNumber?: string;
    pattern: string;
    serial: string;
    customerType: CustomerType;
    customerName?: string;
    customerTaxCode?: string;
    customerAddress?: string;
    customerEmail?: string;
    customerPhone?: string;
    buyerName?: string;
    buyerWantsInvoice?: boolean;
    paymentMethod: InvoicePaymentMethod;
    currency: string;
    subtotal: number;
    vatAmount: number;
    totalAmount: number;
    discountAmount?: number;
    amountInWords?: string;
    arisingDate: string;
    issuedAt?: string;
    notes?: string;
    createdBy?: string;
    createdByName?: string;
    approvedBy?: string;
    approvedByName?: string;
    approvedAt?: string;
    createdAt: string;
    updatedAt: string;
    items?: EInvoiceItemData[];
    history?: EInvoiceHistoryData[];
}
export declare class EInvoiceSummary {
    id: string;
    invoiceCode: string;
    status: EInvoiceStatus;
    invoiceNumber?: string;
    customerName?: string;
    buyerName?: string;
    customerType: CustomerType;
    totalAmount: number;
    arisingDate: string;
    paymentMethod: InvoicePaymentMethod;
    createdAt: string;
}
export declare class ProviderConfigData {
    id: string;
    tenantId: string;
    hotelId?: string;
    providerType: ProviderType;
    isActive: boolean;
    apiUrl: string;
    username: string;
    serialCert?: string;
    clientId?: string;
    deviceId?: string;
    signType?: number;
    taxCode: string;
    companyName: string;
    companyAddress: string;
    pattern: string;
    serial: string;
    defaultCurrency?: string;
    defaultVatRate?: number;
    requireApproval?: boolean;
    einvoiceCheckoutMode?: EInvoiceCheckoutMode;
    consumerSaleNameOverride?: string | null;
}
export declare const EINVOICE_PATTERNS: {
    readonly CREATE: "einvoice.create";
    readonly CREATE_FROM_INVOICE: "einvoice.create_from_invoice";
    readonly UPDATE: "einvoice.update";
    readonly ISSUE: "einvoice.issue";
    readonly DELETE: "einvoice.delete";
    readonly FIND_ALL: "einvoice.find_all";
    readonly FIND_ONE: "einvoice.find_one";
    readonly FIND_BY_FOLIO: "einvoice.find_by_folio";
    readonly GET_PDF: "einvoice.get_pdf";
    readonly GET_HTML: "einvoice.get_html";
    readonly PREVIEW_LINK: "einvoice.preview_link";
    readonly SYNC_STATUS: "einvoice.sync_status";
    readonly GET_XML: "einvoice.get_xml";
    readonly PROVIDER_CONFIG_SAVE: "einvoice.provider_config.save";
    readonly PROVIDER_CONFIG_GET: "einvoice.provider_config.get";
    readonly PROVIDER_CONFIG_STATUS: "einvoice.provider_config.status";
    readonly PROVIDER_CONFIG_DELETE: "einvoice.provider_config.delete";
    readonly CANCEL: "einvoice.cancel";
    readonly ADJUST: "einvoice.adjust";
    readonly REPLACE: "einvoice.replace";
    readonly SUBMIT_APPROVAL: "einvoice.submit_approval";
    readonly APPROVE: "einvoice.approve";
    readonly REJECT: "einvoice.reject";
};
export declare class CreateEInvoiceNatsRequest {
    tenantId: string;
    hotelId: string;
    bookingId?: string;
    folioGroupId?: string;
    userId?: string;
    userName?: string;
    customerType: CustomerType;
    customerName?: string;
    customerTaxCode?: string;
    customerAddress?: string;
    customerEmail?: string;
    customerPhone?: string;
    buyerName?: string;
    buyerWantsInvoice?: boolean;
    paymentMethod: InvoicePaymentMethod;
    arisingDate: string;
    notes?: string;
    discountAmount?: number;
    items: EInvoiceItemInput[];
}
export declare class FindEInvoiceByFolioNatsRequest {
    tenantId: string;
    hotelId: string;
    folioGroupId: string;
}
export declare class CreateEInvoiceFromInvoiceNatsRequest {
    tenantId: string;
    hotelId: string;
    userId?: string;
    userName?: string;
    invoiceId: string;
    customerType: CustomerType;
    customerName?: string;
    customerTaxCode?: string;
    customerAddress?: string;
    customerEmail?: string;
    customerPhone?: string;
    buyerName?: string;
    buyerWantsInvoice?: boolean;
    paymentMethod: InvoicePaymentMethod;
    arisingDate?: string;
    notes?: string;
    discountAmount?: number;
}
export declare class UpdateEInvoiceNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
    userId?: string;
    userName?: string;
    customerType?: CustomerType;
    customerName?: string;
    customerTaxCode?: string;
    customerAddress?: string;
    customerEmail?: string;
    customerPhone?: string;
    buyerName?: string;
    paymentMethod?: InvoicePaymentMethod;
    arisingDate?: string;
    notes?: string;
    items?: EInvoiceItemInput[];
    discountAmount?: number;
}
export declare class IssueEInvoiceNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
    userId?: string;
    userName?: string;
}
export declare class DeleteEInvoiceNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
    userId?: string;
    userName?: string;
}
export declare class SubmitApprovalNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
    userId?: string;
    userName?: string;
}
export declare class ApproveEInvoiceNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
    userId?: string;
    userName?: string;
}
export declare class RejectEInvoiceNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
    reason: string;
    userId?: string;
    userName?: string;
}
export declare class FindEInvoicesNatsRequest {
    tenantId: string;
    hotelId?: string;
    status?: EInvoiceStatus;
    search?: string;
    bookingId?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
}
export declare class FindEInvoiceNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
}
export declare class GetEInvoicePdfNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
}
export declare class GetEInvoiceHtmlNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
}
/** Đồng bộ trạng thái hóa đơn từ nhà cung cấp (MISA: hủy tay trên cổng, bị thay thế/điều chỉnh, số/mã CQT). */
export declare class SyncEInvoiceStatusNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
    userId?: string;
    userName?: string;
}
/** Xem trước hóa đơn NHÁP trên nhà cung cấp (MISA: link sống 5 phút). */
export declare class PreviewEInvoiceNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
}
export declare class GetEInvoiceXmlNatsRequest {
    tenantId: string;
    hotelId: string;
    id: string;
}
export declare class SaveProviderConfigNatsRequest {
    tenantId: string;
    hotelId?: string;
    scope?: 'chain';
    providerType: ProviderType;
    apiUrl: string;
    username: string;
    password?: string;
    serialCert?: string;
    clientId?: string;
    clientSecret?: string;
    deviceId?: string;
    signType?: number;
    taxCode: string;
    companyName: string;
    companyAddress: string;
    pattern: string;
    serial: string;
    defaultCurrency?: string;
    defaultVatRate?: number;
    requireApproval?: boolean;
    einvoiceCheckoutMode?: EInvoiceCheckoutMode;
    consumerSaleNameOverride?: string | null;
    confirmSwitch?: boolean;
}
export declare class GetProviderConfigNatsRequest {
    tenantId: string;
    hotelId: string;
    providerType?: ProviderType;
}
export declare class GetProviderConfigStatusNatsRequest {
    tenantId: string;
    hotelId: string;
    providerType?: ProviderType;
}
export declare class DeleteProviderConfigNatsRequest {
    tenantId: string;
    hotelId?: string;
    scope?: 'chain';
    providerType?: ProviderType;
}
export declare class ProviderConfigStatusData {
    source: 'HOTEL' | 'CHAIN' | 'NONE';
    config?: ProviderConfigData | null;
    chainConfig?: ProviderConfigData | null;
    hasOwnConfig: boolean;
    supportedProviders?: string[];
}
export declare class CancelEInvoiceNatsRequest {
    id: string;
    tenantId: string;
    hotelId: string;
    reason: string;
    userId?: string;
    userName?: string;
}
export declare class AdjustEInvoiceNatsRequest {
    originalEInvoiceId: string;
    tenantId: string;
    hotelId: string;
    reason: string;
    items?: EInvoiceItemInput[];
    adjustReplaceReasonCode?: number;
    userId?: string;
    userName?: string;
}
export declare class ReplaceEInvoiceNatsRequest {
    originalEInvoiceId: string;
    tenantId: string;
    hotelId: string;
    reason: string;
    items?: EInvoiceItemInput[];
    adjustReplaceReasonCode?: number;
    customerName?: string;
    customerTaxCode?: string;
    customerAddress?: string;
    userId?: string;
    userName?: string;
}
export type CreateEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type CreateEInvoiceFromInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type UpdateEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type IssueEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type DeleteEInvoiceNatsResponse = NatsResponse<{
    id: string;
}>;
export type FindEInvoicesNatsResponse = NatsPaginatedResponse<EInvoiceSummary>;
export type FindEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type FindEInvoiceByFolioNatsResponse = NatsResponse<EInvoiceSummary | null>;
export type GetEInvoicePdfNatsResponse = NatsResponse<{
    pdf: string;
}>;
export type GetEInvoiceHtmlNatsResponse = NatsResponse<{
    html: string;
}>;
export type SyncEInvoiceStatusNatsResponse = NatsResponse<EInvoiceData>;
export type PreviewEInvoiceNatsResponse = NatsResponse<{
    url: string;
}>;
export type SaveProviderConfigNatsResponse = NatsResponse<ProviderConfigData>;
export type GetProviderConfigNatsResponse = NatsResponse<ProviderConfigData>;
export type GetProviderConfigStatusNatsResponse = NatsResponse<ProviderConfigStatusData>;
export type DeleteProviderConfigNatsResponse = NatsResponse<{
    deleted: boolean;
}>;
export type CancelEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type AdjustEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type ReplaceEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
//# sourceMappingURL=index.d.ts.map