/**
 * Sales Domain Enums
 */
export declare enum CorporateAccountType {
    CORPORATE = "CORPORATE",
    INDIVIDUAL = "INDIVIDUAL"
}
export declare enum CorporateAccountStatus {
    ACTIVE = "ACTIVE",
    INACTIVE = "INACTIVE",
    SUSPENDED = "SUSPENDED"
}
export declare enum ARTransactionType {
    CHARGE = "CHARGE",
    PAYMENT = "PAYMENT",
    ADJUSTMENT = "ADJUSTMENT",
    WRITE_OFF = "WRITE_OFF",
    /** BL-226: đảo trọn một khoản thu (ghi nợ lại, không tạo qua API ghi sổ thường) */
    REVERSAL = "REVERSAL"
}
export declare enum ContractStatus {
    DRAFT = "DRAFT",
    ACTIVE = "ACTIVE",
    EXPIRED = "EXPIRED",
    RENEWED = "RENEWED"
}
export declare enum SalesActivityType {
    CALL = "CALL",
    VISIT = "VISIT",
    EMAIL = "EMAIL",
    MEETING = "MEETING",
    SITE_INSPECTION = "SITE_INSPECTION",
    OTHER = "OTHER"
}
export declare enum LeadSource {
    REFERRAL = "REFERRAL",
    COLD_CALL = "COLD_CALL",
    WEBSITE = "WEBSITE",
    EVENT = "EVENT",
    OTHER = "OTHER"
}
export declare enum LeadStage {
    INQUIRY = "INQUIRY",
    PROPOSAL = "PROPOSAL",
    NEGOTIATION = "NEGOTIATION",
    WON = "WON",
    LOST = "LOST"
}
export declare enum SalesCommissionAppliesTo {
    CORPORATE = "CORPORATE",
    TRAVEL_AGENT = "TRAVEL_AGENT",
    ALL = "ALL"
}
//# sourceMappingURL=sales.enum.d.ts.map