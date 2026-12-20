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

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NatsResponse, NatsPaginatedResponse } from '../../common/nats-response.interface';
import { EInvoiceStatus, CustomerType, InvoicePaymentMethod, ProviderType, EInvoiceAction, EInvoiceCheckoutMode } from '../enums';

// ============================================================================
// SHARED DATA TYPES
// ============================================================================

/**
 * Input item for create/update requests (computed fields optional — service calculates them)
 */
export class EInvoiceItemInput {
  @ApiProperty({ description: 'Item order' })
  orderBy: number;

  @ApiPropertyOptional({ description: 'Product/service code' })
  code?: string;

  @ApiProperty({ description: 'Product/service name' })
  name: string;

  @ApiPropertyOptional({ description: 'Unit of measurement (e.g., Đêm, Lần, Phần)' })
  unit?: string;

  @ApiProperty({ description: 'Quantity' })
  quantity: number;

  @ApiProperty({ description: 'Unit price' })
  unitPrice: number;

  @ApiProperty({ description: 'VAT rate (-3, -2, -1, 0, 5, 8, 10)' })
  vatRate: number;

  @ApiPropertyOptional({ description: 'Discount percentage' })
  discount?: number;
}

/**
 * Full item data with computed fields (for responses)
 */
export class EInvoiceItemData extends EInvoiceItemInput {
  @ApiProperty({ description: 'Subtotal (quantity * unitPrice)' })
  subtotal: number;

  @ApiProperty({ description: 'VAT amount' })
  vatAmount: number;

  @ApiProperty({ description: 'Total (subtotal + vatAmount)' })
  total: number;

  @ApiPropertyOptional({ description: 'Discount amount' })
  discountAmount?: number;
}

export class EInvoiceHistoryData {
  @ApiProperty({ description: 'History record ID' })
  id: string;

  @ApiProperty({ description: 'Action performed', enum: EInvoiceAction })
  action: EInvoiceAction;

  @ApiPropertyOptional({ description: 'Performed by user ID' })
  performedBy?: string;

  @ApiPropertyOptional({ description: 'Performed by user name' })
  performedByName?: string;

  @ApiPropertyOptional({ description: 'Action details (provider response, errors, etc.)' })
  details?: any;

  @ApiProperty({ description: 'Timestamp' })
  createdAt: string;
}

export class EInvoiceData {
  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;

  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiPropertyOptional({ description: 'Linked Invoice ID' })
  invoiceId?: string;

  @ApiProperty({ description: 'Internal invoice code' })
  invoiceCode: string;

  @ApiProperty({ description: 'Status', enum: EInvoiceStatus })
  status: EInvoiceStatus;

  @ApiProperty({ description: 'Provider type', enum: ProviderType })
  providerType: ProviderType;

  @ApiProperty({ description: 'System-generated fkey sent to provider' })
  providerFkey: string;

  @ApiPropertyOptional({ description: 'Provider internal key' })
  providerKey?: string;

  @ApiPropertyOptional({ description: 'Invoice number from provider' })
  invoiceNumber?: string;

  @ApiProperty({ description: 'Invoice pattern (mẫu số)' })
  pattern: string;

  @ApiProperty({ description: 'Invoice serial (ký hiệu)' })
  serial: string;

  @ApiProperty({ description: 'Customer type', enum: CustomerType })
  customerType: CustomerType;

  @ApiPropertyOptional({ description: 'Company name' })
  customerName?: string;

  @ApiPropertyOptional({ description: 'Customer tax code (MST)' })
  customerTaxCode?: string;

  @ApiPropertyOptional({ description: 'Customer address' })
  customerAddress?: string;

  @ApiPropertyOptional({ description: 'Customer email' })
  customerEmail?: string;

  @ApiPropertyOptional({ description: 'Customer phone' })
  customerPhone?: string;

  @ApiPropertyOptional({ description: 'Buyer name (individual)' })
  buyerName?: string;

  @ApiPropertyOptional({ description: 'Whether invoice was sent to buyer' })
  buyerWantsInvoice?: boolean;

  @ApiProperty({ description: 'Payment method', enum: InvoicePaymentMethod })
  paymentMethod: InvoicePaymentMethod;

  @ApiProperty({ description: 'Currency', default: 'VND' })
  currency: string;

  @ApiProperty({ description: 'Subtotal before tax' })
  subtotal: number;

  @ApiProperty({ description: 'VAT amount' })
  vatAmount: number;

  @ApiProperty({ description: 'Total amount' })
  totalAmount: number;

  @ApiPropertyOptional({ description: 'Invoice-level discount amount' })
  discountAmount?: number;

  @ApiPropertyOptional({ description: 'Amount in words' })
  amountInWords?: string;

  @ApiProperty({ description: 'Arising date (ISO format)' })
  arisingDate: string;

  @ApiPropertyOptional({ description: 'Issued at timestamp' })
  issuedAt?: string;

  @ApiPropertyOptional({ description: 'Notes' })
  notes?: string;

  @ApiPropertyOptional({ description: 'Created by user ID' })
  createdBy?: string;

  @ApiPropertyOptional({ description: 'Created by user name' })
  createdByName?: string;

  @ApiPropertyOptional({ description: 'Approved by user ID' })
  approvedBy?: string;

  @ApiPropertyOptional({ description: 'Approved by user name' })
  approvedByName?: string;

  @ApiPropertyOptional({ description: 'When approved' })
  approvedAt?: string;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: string;

  @ApiProperty({ description: 'Last update timestamp' })
  updatedAt: string;

  @ApiPropertyOptional({ description: 'Line items', type: [EInvoiceItemData] })
  items?: EInvoiceItemData[];

  @ApiPropertyOptional({ description: 'History records', type: [EInvoiceHistoryData] })
  history?: EInvoiceHistoryData[];
}

export class EInvoiceSummary {
  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;

  @ApiProperty({ description: 'Internal invoice code' })
  invoiceCode: string;

  @ApiProperty({ description: 'Status', enum: EInvoiceStatus })
  status: EInvoiceStatus;

  @ApiPropertyOptional({ description: 'Invoice number from provider' })
  invoiceNumber?: string;

  @ApiPropertyOptional({ description: 'Customer name' })
  customerName?: string;

  @ApiPropertyOptional({ description: 'Buyer name' })
  buyerName?: string;

  @ApiProperty({ description: 'Customer type', enum: CustomerType })
  customerType: CustomerType;

  @ApiProperty({ description: 'Total amount' })
  totalAmount: number;

  @ApiProperty({ description: 'Arising date' })
  arisingDate: string;

  @ApiProperty({ description: 'Payment method', enum: InvoicePaymentMethod })
  paymentMethod: InvoicePaymentMethod;

  @ApiProperty({ description: 'Creation timestamp' })
  createdAt: string;
}

export class ProviderConfigData {
  @ApiProperty({ description: 'Config ID' })
  id: string;

  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiPropertyOptional({ description: 'Hotel ID (null = chain-level config)' })
  hotelId?: string;

  @ApiProperty({ description: 'Provider type', enum: ProviderType })
  providerType: ProviderType;

  @ApiProperty({ description: 'Is active' })
  isActive: boolean;

  @ApiProperty({ description: 'API URL' })
  apiUrl: string;

  @ApiProperty({ description: 'Username' })
  username: string;

  @ApiPropertyOptional({ description: 'HSM serial cert' })
  serialCert?: string;

  @ApiPropertyOptional({ description: 'MISA: Client ID' })
  clientId?: string;

  @ApiPropertyOptional({ description: 'MISA: Device ID đã xác thực 2FA' })
  deviceId?: string;

  @ApiPropertyOptional({ description: 'MISA: kiểu ký (2 = HSM, 5 = không ký)' })
  signType?: number;

  @ApiProperty({ description: 'Tax code (MST)' })
  taxCode: string;

  @ApiProperty({ description: 'Company name' })
  companyName: string;

  @ApiProperty({ description: 'Company address' })
  companyAddress: string;

  @ApiProperty({ description: 'Invoice pattern (mẫu số)' })
  pattern: string;

  @ApiProperty({ description: 'Invoice serial (ký hiệu)' })
  serial: string;

  @ApiPropertyOptional({ description: 'Default currency', default: 'VND' })
  defaultCurrency?: string;

  @ApiPropertyOptional({ description: 'Default VAT rate', default: 8 })
  defaultVatRate?: number;

  @ApiPropertyOptional({ description: 'Require approval before issuing e-invoice', default: false })
  requireApproval?: boolean;

  @ApiPropertyOptional({ description: 'Checkout e-invoice mode', enum: EInvoiceCheckoutMode, default: EInvoiceCheckoutMode.ON_REQUEST })
  einvoiceCheckoutMode?: EInvoiceCheckoutMode;

  @ApiPropertyOptional({ description: 'Tên đơn vị cố định in trên hóa đơn khi bán cho người tiêu dùng (rỗng/không có = không ghi đè, dùng tên người dùng nhập). Tối đa 200 ký tự.', maxLength: 200 })
  consumerSaleNameOverride?: string | null;
}

// ============================================================================
// NATS PATTERNS
// ============================================================================

export const EINVOICE_PATTERNS = {
  CREATE: 'einvoice.create',
  CREATE_FROM_INVOICE: 'einvoice.create_from_invoice',
  UPDATE: 'einvoice.update',
  ISSUE: 'einvoice.issue',
  DELETE: 'einvoice.delete',
  FIND_ALL: 'einvoice.find_all',
  FIND_ONE: 'einvoice.find_one',
  FIND_BY_FOLIO: 'einvoice.find_by_folio',
  GET_PDF: 'einvoice.get_pdf',
  GET_HTML: 'einvoice.get_html',
  PREVIEW_LINK: 'einvoice.preview_link',
  SYNC_STATUS: 'einvoice.sync_status',
  GET_XML: 'einvoice.get_xml',
  PROVIDER_CONFIG_SAVE: 'einvoice.provider_config.save',
  PROVIDER_CONFIG_GET: 'einvoice.provider_config.get',
  PROVIDER_CONFIG_STATUS: 'einvoice.provider_config.status',
  PROVIDER_CONFIG_DELETE: 'einvoice.provider_config.delete',
  CANCEL: 'einvoice.cancel',
  ADJUST: 'einvoice.adjust',
  REPLACE: 'einvoice.replace',
  SUBMIT_APPROVAL: 'einvoice.submit_approval',
  APPROVE: 'einvoice.approve',
  REJECT: 'einvoice.reject',
} as const;

// ============================================================================
// REQUEST TYPES
// ============================================================================

export class CreateEInvoiceNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiPropertyOptional({ description: 'Linked Booking ID (auto-create từ checkout — dùng dedup)' })
  bookingId?: string;

  @ApiPropertyOptional({ description: 'Linked Folio Group ID (hóa đơn gộp — dùng dedup chống xuất trùng cho nhóm)' })
  folioGroupId?: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;

  @ApiProperty({ description: 'Customer type', enum: CustomerType })
  customerType: CustomerType;

  @ApiPropertyOptional({ description: 'Company name (required for BUSINESS)' })
  customerName?: string;

  @ApiPropertyOptional({ description: 'Customer tax code (required for BUSINESS)' })
  customerTaxCode?: string;

  @ApiPropertyOptional({ description: 'Customer address (required for BUSINESS)' })
  customerAddress?: string;

  @ApiPropertyOptional({ description: 'Customer email' })
  customerEmail?: string;

  @ApiPropertyOptional({ description: 'Customer phone' })
  customerPhone?: string;

  @ApiPropertyOptional({ description: 'Buyer name (required for INDIVIDUAL)' })
  buyerName?: string;

  @ApiPropertyOptional({ description: 'Whether buyer wants invoice sent to them. Invoice is always created per law.' })
  buyerWantsInvoice?: boolean;

  @ApiProperty({ description: 'Payment method', enum: InvoicePaymentMethod })
  paymentMethod: InvoicePaymentMethod;

  @ApiProperty({ description: 'Arising date (ISO YYYY-MM-DD)' })
  arisingDate: string;

  @ApiPropertyOptional({ description: 'Notes' })
  notes?: string;

  @ApiPropertyOptional({ description: 'Invoice-level discount amount (subtracted from total before tax)' })
  discountAmount?: number;

  @ApiProperty({ description: 'Line items', type: [EInvoiceItemInput] })
  items: EInvoiceItemInput[];
}

export class FindEInvoiceByFolioNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'Folio Group ID' })
  folioGroupId: string;
}

export class CreateEInvoiceFromInvoiceNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;

  @ApiProperty({ description: 'Source Invoice ID' })
  invoiceId: string;

  @ApiProperty({ description: 'Customer type', enum: CustomerType })
  customerType: CustomerType;

  @ApiPropertyOptional({ description: 'Company name (override)' })
  customerName?: string;

  @ApiPropertyOptional({ description: 'Customer tax code (override)' })
  customerTaxCode?: string;

  @ApiPropertyOptional({ description: 'Customer address (override)' })
  customerAddress?: string;

  @ApiPropertyOptional({ description: 'Customer email' })
  customerEmail?: string;

  @ApiPropertyOptional({ description: 'Customer phone' })
  customerPhone?: string;

  @ApiPropertyOptional({ description: 'Buyer name' })
  buyerName?: string;

  @ApiPropertyOptional({ description: 'Whether invoice was sent to buyer' })
  buyerWantsInvoice?: boolean;

  @ApiProperty({ description: 'Payment method', enum: InvoicePaymentMethod })
  paymentMethod: InvoicePaymentMethod;

  @ApiPropertyOptional({ description: 'Arising date (ISO YYYY-MM-DD). Defaults to today.' })
  arisingDate?: string;

  @ApiPropertyOptional({ description: 'Notes' })
  notes?: string;

  @ApiPropertyOptional({ description: 'Invoice-level discount amount' })
  discountAmount?: number;
}

export class UpdateEInvoiceNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;

  @ApiPropertyOptional({ description: 'Customer type', enum: CustomerType })
  customerType?: CustomerType;

  @ApiPropertyOptional({ description: 'Company name' })
  customerName?: string;

  @ApiPropertyOptional({ description: 'Customer tax code' })
  customerTaxCode?: string;

  @ApiPropertyOptional({ description: 'Customer address' })
  customerAddress?: string;

  @ApiPropertyOptional({ description: 'Customer email' })
  customerEmail?: string;

  @ApiPropertyOptional({ description: 'Customer phone' })
  customerPhone?: string;

  @ApiPropertyOptional({ description: 'Buyer name' })
  buyerName?: string;

  @ApiPropertyOptional({ description: 'Payment method', enum: InvoicePaymentMethod })
  paymentMethod?: InvoicePaymentMethod;

  @ApiPropertyOptional({ description: 'Arising date (ISO YYYY-MM-DD)' })
  arisingDate?: string;

  @ApiPropertyOptional({ description: 'Notes' })
  notes?: string;

  @ApiPropertyOptional({ description: 'Updated line items', type: [EInvoiceItemInput] })
  items?: EInvoiceItemInput[];

  @ApiPropertyOptional({ description: 'Invoice-level discount amount' })
  discountAmount?: number;
}

export class IssueEInvoiceNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;
}

export class DeleteEInvoiceNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;
}

export class SubmitApprovalNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;
}

export class ApproveEInvoiceNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;
}

export class RejectEInvoiceNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;

  @ApiProperty({ description: 'Reason for rejection' })
  reason: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;
}

export class FindEInvoicesNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiPropertyOptional({ description: 'Hotel ID' })
  hotelId?: string;

  @ApiPropertyOptional({ description: 'Filter by status', enum: EInvoiceStatus })
  status?: EInvoiceStatus;

  @ApiPropertyOptional({ description: 'Search query (invoice code, customer name)' })
  search?: string;

  @ApiPropertyOptional({ description: 'Filter by booking ID' })
  bookingId?: string;

  @ApiPropertyOptional({ description: 'Filter by date from (ISO)' })
  dateFrom?: string;

  @ApiPropertyOptional({ description: 'Filter by date to (ISO)' })
  dateTo?: string;

  @ApiPropertyOptional({ description: 'Page number', default: 1 })
  page?: number;

  @ApiPropertyOptional({ description: 'Items per page', default: 20 })
  limit?: number;
}

export class FindEInvoiceNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;
}

export class GetEInvoicePdfNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;
}

export class GetEInvoiceHtmlNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;
}

/** Đồng bộ trạng thái hóa đơn từ nhà cung cấp (MISA: hủy tay trên cổng, bị thay thế/điều chỉnh, số/mã CQT). */
export class SyncEInvoiceStatusNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;
}

/** Xem trước hóa đơn NHÁP trên nhà cung cấp (MISA: link sống 5 phút). */
export class PreviewEInvoiceNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;
}

export class GetEInvoiceXmlNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;
}

export class SaveProviderConfigNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiPropertyOptional({ description: 'Hotel ID (omit for chain-level config)' })
  hotelId?: string;

  @ApiPropertyOptional({ description: 'Scope: "chain" to save as chain-level config' })
  scope?: 'chain';

  @ApiProperty({ description: 'Provider type', enum: ProviderType })
  providerType: ProviderType;

  @ApiProperty({ description: 'API URL' })
  apiUrl: string;

  @ApiProperty({ description: 'Username' })
  username: string;

  @ApiPropertyOptional({ description: 'Password (omit to keep existing when editing)' })
  password?: string;

  @ApiPropertyOptional({ description: 'HSM serial cert' })
  serialCert?: string;

  @ApiPropertyOptional({ description: 'MISA: Client ID' })
  clientId?: string;

  @ApiPropertyOptional({ description: 'MISA: Client Secret' })
  clientSecret?: string;

  @ApiPropertyOptional({ description: 'MISA: Device ID đã xác thực 2FA' })
  deviceId?: string;

  @ApiPropertyOptional({ description: 'MISA: kiểu ký (2 = HSM, 5 = không ký)' })
  signType?: number;

  @ApiProperty({ description: 'Tax code (MST)' })
  taxCode: string;

  @ApiProperty({ description: 'Company name' })
  companyName: string;

  @ApiProperty({ description: 'Company address' })
  companyAddress: string;

  @ApiProperty({ description: 'Invoice pattern (mẫu số)' })
  pattern: string;

  @ApiProperty({ description: 'Invoice serial (ký hiệu)' })
  serial: string;

  @ApiPropertyOptional({ description: 'Default currency', default: 'VND' })
  defaultCurrency?: string;

  @ApiPropertyOptional({ description: 'Default VAT rate', default: 8 })
  defaultVatRate?: number;

  @ApiPropertyOptional({ description: 'Require approval before issuing e-invoice', default: false })
  requireApproval?: boolean;

  @ApiPropertyOptional({ description: 'Checkout e-invoice mode', enum: EInvoiceCheckoutMode, default: EInvoiceCheckoutMode.ON_REQUEST })
  einvoiceCheckoutMode?: EInvoiceCheckoutMode;

  @ApiPropertyOptional({ description: 'Tên đơn vị cố định in trên hóa đơn khi bán cho người tiêu dùng (rỗng/không có = không ghi đè, dùng tên người dùng nhập). Tối đa 200 ký tự.', maxLength: 200 })
  consumerSaleNameOverride?: string | null;

  @ApiPropertyOptional({ description: 'Xác nhận chuyển provider: khách sạn/chuỗi đã có cấu hình active của provider KHÁC thì tắt cấu hình cũ (giữ lại) và bật cấu hình này', default: false })
  confirmSwitch?: boolean;
}

export class GetProviderConfigNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiPropertyOptional({ description: 'Provider type; omit = cấu hình đang active', enum: ProviderType })
  providerType?: ProviderType;
}

export class GetProviderConfigStatusNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiPropertyOptional({ description: 'Provider type; omit = cấu hình đang active', enum: ProviderType })
  providerType?: ProviderType;
}

export class DeleteProviderConfigNatsRequest {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiPropertyOptional({ description: 'Hotel ID (omit when scope="chain")' })
  hotelId?: string;

  @ApiPropertyOptional({ description: 'Scope: "chain" to delete the chain-level config' })
  scope?: 'chain';

  @ApiPropertyOptional({ description: 'Provider type; omit = cấu hình đang active', enum: ProviderType })
  providerType?: ProviderType;
}

export class ProviderConfigStatusData {
  @ApiProperty({ description: 'Config source: HOTEL, CHAIN, or NONE', enum: ['HOTEL', 'CHAIN', 'NONE'] })
  source: 'HOTEL' | 'CHAIN' | 'NONE';

  @ApiPropertyOptional({ description: 'Active config (hotel or chain fallback)', type: ProviderConfigData })
  config?: ProviderConfigData | null;

  @ApiPropertyOptional({ description: 'Chain-level config if exists', type: ProviderConfigData })
  chainConfig?: ProviderConfigData | null;

  @ApiProperty({ description: 'Whether hotel has its own config override' })
  hasOwnConfig: boolean;

  @ApiPropertyOptional({ description: 'Provider đang được bật trên môi trường này (vd MISA tắt trên prod bằng cờ môi trường)', type: [String] })
  supportedProviders?: string[];
}

// ============================================================================
// CANCEL / ADJUST / REPLACE REQUEST TYPES
// ============================================================================

export class CancelEInvoiceNatsRequest {
  @ApiProperty({ description: 'E-Invoice ID' })
  id: string;

  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'Reason for cancellation' })
  reason: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;
}

export class AdjustEInvoiceNatsRequest {
  @ApiProperty({ description: 'Original E-Invoice ID to adjust' })
  originalEInvoiceId: string;

  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'Reason for adjustment' })
  reason: string;

  @ApiPropertyOptional({ description: 'Adjusted items (if changing line items)', type: [EInvoiceItemInput] })
  items?: EInvoiceItemInput[];

  @ApiPropertyOptional({ description: 'MISA: mã lý do điều chỉnh/thay thế (1-14)' })
  adjustReplaceReasonCode?: number;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;
}

export class ReplaceEInvoiceNatsRequest {
  @ApiProperty({ description: 'Original E-Invoice ID to replace' })
  originalEInvoiceId: string;

  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'Reason for replacement' })
  reason: string;

  @ApiPropertyOptional({ description: 'Replacement items (if changing line items)', type: [EInvoiceItemInput] })
  items?: EInvoiceItemInput[];

  @ApiPropertyOptional({ description: 'MISA: mã lý do điều chỉnh/thay thế (1-14)' })
  adjustReplaceReasonCode?: number;

  @ApiPropertyOptional({ description: 'Override customer info' })
  customerName?: string;

  @ApiPropertyOptional()
  customerTaxCode?: string;

  @ApiPropertyOptional()
  customerAddress?: string;

  @ApiPropertyOptional({ description: 'User ID' })
  userId?: string;

  @ApiPropertyOptional({ description: 'User name' })
  userName?: string;
}

// ============================================================================
// RESPONSE TYPES
// ============================================================================

export type CreateEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type CreateEInvoiceFromInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type UpdateEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type IssueEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type DeleteEInvoiceNatsResponse = NatsResponse<{ id: string }>;
export type FindEInvoicesNatsResponse = NatsPaginatedResponse<EInvoiceSummary>;
export type FindEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type FindEInvoiceByFolioNatsResponse = NatsResponse<EInvoiceSummary | null>;
export type GetEInvoicePdfNatsResponse = NatsResponse<{ pdf: string }>; // base64
export type GetEInvoiceHtmlNatsResponse = NatsResponse<{ html: string }>;
export type SyncEInvoiceStatusNatsResponse = NatsResponse<EInvoiceData>;
export type PreviewEInvoiceNatsResponse = NatsResponse<{ url: string }>;
export type SaveProviderConfigNatsResponse = NatsResponse<ProviderConfigData>;
export type GetProviderConfigNatsResponse = NatsResponse<ProviderConfigData>;
export type GetProviderConfigStatusNatsResponse = NatsResponse<ProviderConfigStatusData>;
export type DeleteProviderConfigNatsResponse = NatsResponse<{ deleted: boolean }>;
export type CancelEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type AdjustEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
export type ReplaceEInvoiceNatsResponse = NatsResponse<EInvoiceData>;
