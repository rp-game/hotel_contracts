/**
 * Get Available Rooms NATS Contract
 *
 * NATS Pattern: room-move.get-available-rooms
 * Handler: booking-service
 * Called by: api-gateway
 */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsUUID, IsNumber, IsDateString } from 'class-validator';
import { NatsResponse } from '../../common/nats-response.interface';
import { AvailableRoom } from '../types';

export class GetAvailableRoomsForMoveRequest {
  @ApiProperty({ description: 'Booking ID to find alternative rooms for' })
  @IsUUID()
  @IsNotEmpty()
  bookingId: string;

  @ApiProperty({ description: 'Tenant ID' })
  @IsUUID()
  @IsNotEmpty()
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  @IsUUID()
  @IsNotEmpty()
  hotelId: string;

  @ApiPropertyOptional({ description: 'Type of move filter' })
  @IsOptional()
  @IsString()
  moveType?: string;

  @ApiPropertyOptional({ description: 'Maximum rate difference' })
  @IsOptional()
  @IsNumber()
  maxRateDifference?: number;

  @ApiPropertyOptional({ description: 'Maximum number of rooms to return' })
  @IsOptional()
  @IsNumber()
  limit?: number;

  @ApiPropertyOptional({ description: 'Whether this is an emergency request' })
  @IsOptional()
  emergency?: boolean;

  @ApiPropertyOptional({
    description:
      'Mốc giờ chuyển hiệu lực từ (ISO datetime). Chỉ tìm phòng trống TỪ mốc này trở đi ' +
      '(không phải cả kỳ lưu trú) — vd khách cũ trả phòng trước mốc này không còn coi là bận. ' +
      'Bỏ trống = mặc định max(giờ nhận phòng gốc của booking, hiện tại).',
  })
  @IsOptional()
  @IsDateString()
  fromTime?: string;

  @ApiPropertyOptional({
    description:
      'ID booking_room (slot) cần chuyển. Có → phòng nguồn/loại phòng/ngày ra lấy theo slot này; ' +
      'bỏ trống → lấy theo phòng header của booking (booking 1 phòng).',
  })
  @IsOptional()
  @IsUUID()
  bookingRoomId?: string;
}

/**
 * Type-safe NATS response wrapper
 */
export type GetAvailableRoomsForMoveNatsResponse = NatsResponse<AvailableRoom[]>;
