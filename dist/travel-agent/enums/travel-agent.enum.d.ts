/**
 * Travel Agent Domain Enums
 */
export declare enum TravelAgentStatus {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    SUSPENDED = "SUSPENDED",
    /** CTV vừa đăng ký qua Zalo Mini App, chờ khách sạn duyệt */
    PENDING = "PENDING",
    REJECTED = "REJECTED"
}
export declare enum CommissionType {
    PERCENTAGE = "PERCENTAGE",
    FLAT_PER_NIGHT = "FLAT_PER_NIGHT",
    FLAT_PER_STAY = "FLAT_PER_STAY"
}
export declare enum CommissionRecordStatus {
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    PAID = "PAID",
    ON_HOLD = "ON_HOLD",
    CANCELLED = "CANCELLED"
}
/** Quyền của CTV tại một khách sạn (BOOK bao gồm VIEW; REFER cấp độc lập) */
export declare enum BrokerPermission {
    REFER = "REFER",
    VIEW = "VIEW",
    BOOK = "BOOK"
}
export declare enum BrokerAccessStatus {
    REQUESTED = "REQUESTED",
    ACTIVE = "ACTIVE",
    REJECTED = "REJECTED",
    REVOKED = "REVOKED"
}
//# sourceMappingURL=travel-agent.enum.d.ts.map