/**
 * BL-223: phí hủy — bản ghi riêng gắn booking đã huỷ.
 *
 * Patterns (handler: booking-service, caller: api-gateway):
 * - booking.cancellation_fee.list    → BookingCancellationFeeDto[] của một booking
 * - booking.cancellation_fee.set     → ghi mới/sửa phí (role sửa phí hủy)
 * - booking.cancellation_fee.delete  → xoá phí (role sửa phí hủy)
 */
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NatsResponse } from '../../common/nats-response.interface';

export class BookingCancellationFeeDto {
  @ApiProperty() id: string;
  @ApiProperty() bookingId: string;
  @ApiPropertyOptional({ nullable: true, description: 'null = huỷ cả booking; có giá trị = phí của MỘT phòng huỷ lẻ (booking_rooms.id)' })
  bookingRoomId: string | null;
  @ApiPropertyOptional({ nullable: true, description: 'Số phòng của phòng huỷ lẻ' })
  roomNumber: string | null;
  @ApiProperty({ description: 'Số tiền đã nhập (trước/sau VAT tuỳ priceInputMode)' }) inputAmount: number;
  @ApiProperty({ enum: ['pre_tax', 'post_tax'] }) priceInputMode: 'pre_tax' | 'post_tax';
  @ApiProperty() netAmount: number;
  @ApiProperty() taxAmount: number;
  @ApiProperty() grossAmount: number;
  @ApiProperty({ description: 'Ngày ghi nhận doanh thu (YYYY-MM-DD) = ngày huỷ' }) recognizedDate: string;
  @ApiPropertyOptional({ nullable: true }) createdBy: string | null;
  @ApiPropertyOptional({ nullable: true }) updatedBy: string | null;
  @ApiProperty() createdAt: string;
  @ApiProperty() updatedAt: string;
}

export interface ListCancellationFeesNatsRequest {
  tenantId: string;
  hotelId: string;
  bookingId: string;
}

export interface SetCancellationFeeNatsRequest {
  tenantId: string;
  hotelId: string;
  bookingId: string;
  /** Bỏ trống = phí cấp booking (booking huỷ toàn phần) */
  bookingRoomId?: string | null;
  /** Số tiền trước/sau VAT theo cấu hình khách sạn, >= 0 */
  amount: number;
  updatedBy?: string;
}

export interface DeleteCancellationFeeNatsRequest {
  tenantId: string;
  hotelId: string;
  bookingId: string;
  feeId: string;
  updatedBy?: string;
}

export type ListCancellationFeesNatsResponse = NatsResponse<BookingCancellationFeeDto[]>;
export type SetCancellationFeeNatsResponse = NatsResponse<BookingCancellationFeeDto>;
export type DeleteCancellationFeeNatsResponse = NatsResponse<{ deleted: boolean }>;
