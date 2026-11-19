/**
 * Broker (CTV) hotel access NATS Contracts (BL-109)
 *
 * Handler: booking-service (bảng travel_agent_hotel_access)
 * Called by: api-gateway (broker-app cho CTV; travel-agent/broker-access cho nhân viên)
 */

import { NatsResponse } from '../../common/nats-response.interface';

export const BROKER_ACCESS_PATTERNS = {
  LIST_MINE: 'travel-agent.broker.access.list_mine',
  JOIN_REQUEST: 'travel-agent.broker.access.join_request',
  CHECK: 'travel-agent.broker.access.check',
  ADMIN_LIST: 'travel-agent.broker.access.admin_list',
  ADMIN_PENDING_COUNT: 'travel-agent.broker.access.pending_count',
  ADMIN_APPROVE: 'travel-agent.broker.access.approve',
  ADMIN_REJECT: 'travel-agent.broker.access.reject',
  ADMIN_UPDATE: 'travel-agent.broker.access.update',
  ADMIN_REVOKE: 'travel-agent.broker.access.revoke',
} as const;

export interface BrokerHotelAccessDto {
  id: string;
  travelAgentId: string;
  travelAgentName?: string;
  travelAgentPhone?: string | null;
  hotelId: string;
  /** Quyền đã cấp: REFER / VIEW / BOOK */
  permissions: string[];
  /** REQUESTED | ACTIVE | REJECTED | REVOKED */
  status: string;
  validFrom: string | null;
  validTo: string | null;
  requestedAt: string;
  decidedBy: string | null;
  decidedAt: string | null;
  rejectReason: string | null;
  /** ACTIVE và đang trong thời hạn hiệu lực */
  effective: boolean;
  /** Quyền thực dùng được (BOOK ⇒ gồm VIEW); rỗng nếu chưa hiệu lực */
  effectivePermissions: string[];
  /** BOOK: tự động xác nhận booking CTV đặt (mặc định tắt: chờ khách sạn xác nhận) */
  autoConfirm: boolean;
}

export interface BrokerAccessListMineNatsRequest {
  tenantId: string;
  travelAgentId: string;
}

export interface BrokerJoinRequestNatsRequest {
  tenantId: string;
  travelAgentId: string;
  hotelId: string;
  fullName: string;
  phone: string;
}

export interface BrokerAccessCheckNatsRequest {
  tenantId: string;
  travelAgentId: string;
  hotelId: string;
  /** REFER | VIEW | BOOK */
  permission: string;
}
export interface BrokerAccessCheckNatsResponseData {
  allowed: boolean;
  access?: BrokerHotelAccessDto;
}

export interface BrokerAccessAdminListNatsRequest {
  tenantId: string;
  /** Giới hạn theo khách sạn (user cấp khách sạn); chain user để trống = mọi khách sạn */
  hotelId?: string;
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
  /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
  scopeHotelIds?: string[];
}
export interface BrokerAccessAdminListNatsResponseData {
  data: BrokerHotelAccessDto[];
  total: number;
  page: number;
  limit: number;
}

export interface BrokerAccessPendingCountNatsRequest {
  tenantId: string;
  hotelId?: string;
  /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
  scopeHotelIds?: string[];
}

interface BrokerAccessAdminBase {
  tenantId: string;
  accessId: string;
  /** Khớp khách sạn của user cấp khách sạn; để trống với chain user */
  scopeHotelId?: string;
  decidedBy: string;
  decidedByName?: string;
  /** Allow-list khách sạn của user (JWT hotelIds hoặc [hotelId]); có giá trị thì mọi truy vấn/thao tác chỉ trong các khách sạn này. undefined/rỗng = không giới hạn (chuỗi) */
  scopeHotelIds?: string[];
}
export interface BrokerAccessApproveNatsRequest extends BrokerAccessAdminBase {
  permissions: string[];
  autoConfirm?: boolean;
  validFrom?: string | null;
  validTo?: string | null;
}
export interface BrokerAccessRejectNatsRequest extends BrokerAccessAdminBase {
  reason: string;
}
export interface BrokerAccessUpdateNatsRequest extends BrokerAccessAdminBase {
  permissions?: string[];
  autoConfirm?: boolean;
  validFrom?: string | null;
  validTo?: string | null;
}
export interface BrokerAccessRevokeNatsRequest extends BrokerAccessAdminBase {
  reason?: string;
}

export type BrokerAccessNatsResult<T> = NatsResponse<T>;
