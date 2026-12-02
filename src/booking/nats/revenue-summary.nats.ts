/**
 * Booking Revenue Summary NATS Contract
 *
 * NATS Pattern: booking.revenue.summary
 * Handler: booking-service
 * Called by: report-service
 */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NatsResponse } from '../../common/nats-response.interface';

export class BookingRevenueSummaryRequest {
  @ApiProperty() tenantId: string;
  @ApiProperty() hotelId: string;
  @ApiProperty({ description: 'Start date inclusive (YYYY-MM-DD or ISO)' }) startDate: string;
  @ApiProperty({ description: 'End date inclusive (YYYY-MM-DD or ISO)' }) endDate: string;
}

export class BookingCancellationFeeDayItem {
  @ApiProperty({ description: 'YYYY-MM-DD' }) date: string;
  @ApiProperty() net: number;
  @ApiProperty() gross: number;
}

export class BookingRevenueSummaryData {
  @ApiProperty({ description: 'Total room revenue (SUM of grossAmount from active bookings)' })
  roomRevenue: number;

  @ApiProperty({ description: 'Total number of active bookings in range' })
  totalBookings: number;

  @ApiProperty({ description: 'Total room nights' })
  totalRoomNights: number;

  @ApiPropertyOptional({ description: 'BL-223: tổng phí hủy (gross) ghi nhận trong kỳ theo ngày huỷ. Không nằm trong roomRevenue, không tính ADR/RevPAR/công suất' })
  cancellationFeeRevenue?: number;

  @ApiPropertyOptional({ description: 'BL-223: tổng phí hủy net (cùng cơ sở tiền phòng theo totalAmount) trong kỳ' })
  cancellationFeeNetRevenue?: number;

  @ApiPropertyOptional({ description: 'BL-223: phí hủy theo ngày ghi nhận (YYYY-MM-DD)', type: () => [BookingCancellationFeeDayItem] })
  cancellationFeeByDate?: BookingCancellationFeeDayItem[];
}

export type BookingRevenueSummaryResponse = NatsResponse<BookingRevenueSummaryData>;
