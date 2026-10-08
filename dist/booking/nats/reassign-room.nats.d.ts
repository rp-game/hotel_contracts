/**
 * Reassign Room NATS Contracts
 * Pattern: booking.room.reassign
 *
 * @deprecated Dùng room move (InitiateRoomMove). Chỉ hỗ trợ booking 1 phòng.
 */
import { NatsResponse } from '../../common';
/** @deprecated Dùng room move (InitiateRoomMove). */
export interface ReassignRoomNatsRequest {
    bookingId: string;
    newRoomId: string;
    assignedBy: string;
    reason?: string;
    tenantId: string;
    hotelId: string;
}
export interface RoomAssignmentData {
    bookingId: string;
    roomId: string;
    roomNumber?: string;
}
export type ReassignRoomNatsResponse = NatsResponse<RoomAssignmentData>;
//# sourceMappingURL=reassign-room.nats.d.ts.map