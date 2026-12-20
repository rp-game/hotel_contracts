/**
 * Change Corporate REST DTO (BL-256)
 * Body của POST /bookings/:id/change-corporate và /bookings/:id/change-corporate/preview.
 * bookingId lấy từ @Param; tenantId/hotelId/userId/userName auto-inject từ JWT ở gateway.
 */
export declare class ChangeCorporateDto {
    hotelId?: string;
    newCorporateId?: string | null;
    reason?: string;
    creditLimitOverride?: boolean;
    creditLimitOverrideReason?: string;
}
export declare class ChangeCorporateRoomResultDto {
    bookingRoomId: string;
    roomNumber: string | null;
    roomTypeName: string | null;
    ratePlanChanged: boolean;
    keptOwnRatePlan: boolean;
    oldRatePlanId: string | null;
    newRatePlanId: string | null;
    oldTotal: number;
    newTotal: number;
}
export declare class ChangeCorporateCompanyDto {
    id: string;
    name: string | null;
}
export declare class ChangeCorporateResultDto {
    dryRun: boolean;
    bookingId: string;
    bookingCode: string;
    oldCorporate: ChangeCorporateCompanyDto | null;
    newCorporate: ChangeCorporateCompanyDto | null;
    source: {
        old: string;
        new: string;
    };
    totals: {
        oldTotal: number;
        newTotal: number;
        oldGross: number;
        newGross: number;
    };
    rooms: ChangeCorporateRoomResultDto[];
    credit: {
        creditLimit: number;
        availableCredit: number;
        projectedExposure: number;
        exceedsLimit: boolean;
        requiresOverride: boolean;
    } | null;
    einvoice: {
        issuedCount: number;
        draftCount: number;
        draftCodes: string[];
    };
    overpaid: {
        paidAmount: number;
        excess: number;
    } | null;
    warnings: string[];
    warningCodes: string[];
}
//# sourceMappingURL=change-corporate.dto.d.ts.map