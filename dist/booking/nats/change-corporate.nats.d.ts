/**
 * Change Corporate NATS Contracts (BL-256)
 * Patterns: booking.change_corporate.preview (xem trước, không ghi) và booking.change_corporate (đổi thật)
 */
import { NatsResponse } from '../../common';
import type { ChangeCorporateResultDto } from '../rest/change-corporate.dto';
export interface ChangeCorporateNatsRequest {
    tenantId: string;
    hotelId: string;
    bookingId: string;
    /** null = bỏ công ty (về khách đi lẻ) */
    newCorporateId: string | null;
    /** Bắt buộc khi đổi thật (tối đa 500 ký tự) */
    reason?: string;
    userId?: string | null;
    userName?: string | null;
    creditLimitOverride?: boolean;
    creditLimitOverrideReason?: string;
}
export type ChangeCorporateResultData = ChangeCorporateResultDto;
export type ChangeCorporateNatsResponse = NatsResponse<ChangeCorporateResultData>;
//# sourceMappingURL=change-corporate.nats.d.ts.map