import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ARTransactionResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() hotelId: string;
  @ApiProperty() corporateAccountId: string;
  @ApiPropertyOptional() bookingId?: string;
  @ApiProperty() transactionType: string;
  @ApiProperty() amount: number;
  @ApiPropertyOptional() description?: string;
  @ApiPropertyOptional() referenceNumber?: string;
  @ApiPropertyOptional() dueDate?: string;
  @ApiProperty() transactionDate: string;
  @ApiProperty() currency: string;
  @ApiProperty() createdBy: string;
  @ApiPropertyOptional() createdByName?: string;
  @ApiProperty() createdAt: Date;
}

export class ARTransactionListResponseDto {
  @ApiProperty({ type: [ARTransactionResponseDto] })
  transactions: ARTransactionResponseDto[];

  @ApiProperty() total: number;
  @ApiProperty() page: number;
  @ApiProperty() limit: number;
  @ApiProperty() totalPages: number;
}

export class AgingBreakdownDto {
  @ApiProperty({ description: 'Current (0-30 days)' }) current: number;
  @ApiProperty({ description: '31-60 days' }) days30: number;
  @ApiProperty({ description: '61-90 days' }) days60: number;
  @ApiProperty({ description: '90+ days' }) days90plus: number;
}

/** BL-238: tổng mọi khách sạn của công ty (khi summary lọc theo 1 khách sạn) */
export class ARSummaryAllHotelsDto {
  @ApiProperty() currentBalance: number;
  @ApiProperty({ description: 'Tiền chưa phân bổ (PAYMENT/ADJUSTMENT/WRITE_OFF chưa đảo − phân bổ ACTIVE)' }) unallocated: number;
  @ApiProperty({ type: AgingBreakdownDto }) aging: AgingBreakdownDto;
}

export class ARSummaryResponseDto {
  @ApiProperty() corporateAccountId: string;
  @ApiProperty() companyName: string;
  @ApiProperty() creditLimit: number;
  @ApiProperty() currentBalance: number;
  @ApiProperty() pendingBookingsTotal: number;
  @ApiProperty() totalExposure: number;
  @ApiProperty() availableCredit: number;
  @ApiProperty() utilizationPercent: number;
  @ApiProperty({ type: AgingBreakdownDto, description: 'Nợ còn lại sau phân bổ theo tuổi từ ngày CHARGE; theo khách sạn nếu có hotelId, không thì toàn bộ' }) aging: AgingBreakdownDto;
  @ApiPropertyOptional({ description: 'Khách sạn đang lọc (currentBalance/aging/unallocated theo khách sạn này; credit/exposure vẫn theo cả công ty)' }) hotelId?: string;
  @ApiPropertyOptional({ description: 'Tiền chưa phân bổ, hiện riêng ngoài các nhóm tuổi (BL-238)' }) unallocated?: number;
  @ApiPropertyOptional({ type: ARSummaryAllHotelsDto, description: 'Chỉ có khi lọc theo hotelId: tổng mọi khách sạn' }) allHotels?: ARSummaryAllHotelsDto;
  @ApiPropertyOptional() lastPaymentDate?: string;
  @ApiPropertyOptional() lastPaymentAmount?: number;
}

export class CreditCheckResponseDto {
  @ApiProperty() creditLimit: number;
  @ApiProperty() currentBalance: number;
  @ApiProperty() pendingBookingsTotal: number;
  @ApiProperty() totalExposure: number;
  @ApiProperty() newAmount: number;
  @ApiProperty() projectedExposure: number;
  @ApiProperty() exceedsLimit: boolean;
  @ApiProperty() availableCredit: number;
}

/**
 * BL-238: nhóm tuổi nợ theo số ngày kể từ ngày CHARGE (nợ còn lại sau phân bổ).
 * Tên field giữ từ bản cũ: current = 0-30, days30 = 31-60, days60 = 61-90, days90 = TRÊN 90 ngày, over120 = không dùng (luôn 0).
 */
export class AROverviewAgingDto {
  @ApiProperty({ description: '0-30 ngày kể từ ngày CHARGE' }) current: number;
  @ApiProperty({ description: '31-60 ngày' }) days30: number;
  @ApiProperty({ description: '61-90 ngày' }) days60: number;
  @ApiProperty({ description: 'Trên 90 ngày' }) days90: number;
  @ApiProperty({ description: 'Không dùng (luôn 0), giữ để tương thích' }) over120: number;
}

export class AROverviewItemDto {
  @ApiProperty() partnerId: string;
  @ApiProperty() partnerName: string;
  @ApiProperty({ enum: ['CORPORATE', 'TRAVEL_AGENT'] }) partnerType: string;
  @ApiProperty() balance: number;
  @ApiProperty({ description: 'Nợ còn lại của các CHARGE đã quá hạn (hạn bảng kê, hoặc due_date, hoặc ngày CHARGE + kỳ hạn)' }) overdueAmount: number;
  @ApiPropertyOptional({ description: 'Tiền chưa phân bổ của đối tác (riêng ngoài nhóm tuổi)' }) unallocated?: number;
  @ApiPropertyOptional() lastTransactionDate?: string;
  @ApiPropertyOptional() oldestUnpaidDate?: string;
  @ApiPropertyOptional() salesPersonId?: string;
  @ApiPropertyOptional() salesPersonName?: string;
  @ApiProperty({ type: AROverviewAgingDto }) agingBuckets: AROverviewAgingDto;
}

export class AROverviewSummaryDto {
  @ApiProperty() totalReceivable: number;
  @ApiProperty() totalOverdue: number;
  @ApiPropertyOptional({ description: 'Tổng tiền chưa phân bổ' }) unallocated?: number;
  @ApiProperty() partnerCount: number;
  @ApiProperty({ type: AROverviewAgingDto }) aging: AROverviewAgingDto;
}

export class AROverviewResponseDto {
  @ApiProperty({ type: AROverviewSummaryDto }) summary: AROverviewSummaryDto;
  @ApiProperty({ type: [AROverviewItemDto] }) items: AROverviewItemDto[];
  @ApiProperty() total: number;
  @ApiProperty() page: number;
  @ApiProperty() limit: number;
}

export class ARBySalesItemDto {
  @ApiProperty() salesPersonId: string;
  @ApiProperty() salesPersonName: string;
  @ApiProperty() partnerCount: number;
  @ApiProperty() totalBalance: number;
  @ApiProperty() overdueAmount: number;
  @ApiProperty() overduePercent: number;
}

export class ARBySalesResponseDto {
  @ApiProperty({ type: [ARBySalesItemDto] }) items: ARBySalesItemDto[];
}
