/**
 * Travel Agent Domain Enums
 */

export enum TravelAgentStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
  /** CTV vừa đăng ký qua Zalo Mini App, chờ khách sạn duyệt */
  PENDING = 'PENDING',
  REJECTED = 'REJECTED',
}

export enum CommissionType {
  PERCENTAGE = 'PERCENTAGE',
  FLAT_PER_NIGHT = 'FLAT_PER_NIGHT',
  FLAT_PER_STAY = 'FLAT_PER_STAY',
}

export enum CommissionRecordStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  PAID = 'PAID',
  ON_HOLD = 'ON_HOLD',
  CANCELLED = 'CANCELLED',
}

/** Quyền của CTV tại một khách sạn (BOOK bao gồm VIEW; REFER cấp độc lập) */
export enum BrokerPermission {
  REFER = 'REFER',
  VIEW = 'VIEW',
  BOOK = 'BOOK',
}

export enum BrokerAccessStatus {
  REQUESTED = 'REQUESTED',
  ACTIVE = 'ACTIVE',
  REJECTED = 'REJECTED',
  REVOKED = 'REVOKED',
}
