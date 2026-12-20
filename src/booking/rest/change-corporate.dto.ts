/**
 * Change Corporate REST DTO (BL-256)
 * Body của POST /bookings/:id/change-corporate và /bookings/:id/change-corporate/preview.
 * bookingId lấy từ @Param; tenantId/hotelId/userId/userName auto-inject từ JWT ở gateway.
 */

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class ChangeCorporateDto {
  @ApiPropertyOptional({ description: 'Khách sạn của đặt phòng (người dùng cấp chuỗi có JWT hotelId rỗng thì gửi hotelId đang chọn)' })
  @IsOptional()
  @IsUUID()
  hotelId?: string;

  @ApiPropertyOptional({ description: 'Công ty mới (sales_corporate_accounts.id). Bỏ trống/null = bỏ công ty (về khách đi lẻ).', nullable: true })
  @IsOptional()
  @IsUUID()
  newCorporateId?: string | null;

  @ApiPropertyOptional({ description: 'Lý do đổi công ty (bắt buộc khi đổi thật, tối đa 500 ký tự)', maxLength: 500 })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;

  @ApiPropertyOptional({ description: 'Ghi đè hạn mức công nợ khi vượt (kèm lý do)' })
  @IsOptional()
  @IsBoolean()
  creditLimitOverride?: boolean;

  @ApiPropertyOptional({ description: 'Lý do ghi đè hạn mức (tối đa 500 ký tự)', maxLength: 500 })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  creditLimitOverrideReason?: string;
}

export class ChangeCorporateRoomResultDto {
  @ApiProperty() bookingRoomId: string;
  @ApiProperty({ nullable: true, type: String }) roomNumber: string | null;
  @ApiProperty({ nullable: true, type: String }) roomTypeName: string | null;
  @ApiProperty({ description: 'Phòng được chuyển sang gói giá của công ty mới (hoặc về giá mặc định khi bỏ công ty)' }) ratePlanChanged: boolean;
  @ApiProperty({ description: 'Phòng dùng gói giá do người dùng chọn nên giữ nguyên' }) keptOwnRatePlan: boolean;
  @ApiProperty({ nullable: true, type: String }) oldRatePlanId: string | null;
  @ApiProperty({ nullable: true, type: String }) newRatePlanId: string | null;
  @ApiProperty() oldTotal: number;
  @ApiProperty() newTotal: number;
}

export class ChangeCorporateCompanyDto {
  @ApiProperty() id: string;
  @ApiProperty({ nullable: true, type: String }) name: string | null;
}

export class ChangeCorporateResultDto {
  @ApiProperty({ description: 'true = xem trước (không ghi)' }) dryRun: boolean;
  @ApiProperty() bookingId: string;
  @ApiProperty() bookingCode: string;
  @ApiProperty({ nullable: true, type: () => ChangeCorporateCompanyDto }) oldCorporate: ChangeCorporateCompanyDto | null;
  @ApiProperty({ nullable: true, type: () => ChangeCorporateCompanyDto }) newCorporate: ChangeCorporateCompanyDto | null;
  @ApiProperty({ description: 'Nguồn đặt phòng cũ/mới', example: { old: 'DIRECT', new: 'CORPORATE' } }) source: { old: string; new: string };
  @ApiProperty({ description: 'Tổng tiền cũ/mới (net) và gross cũ/mới' }) totals: { oldTotal: number; newTotal: number; oldGross: number; newGross: number };
  @ApiProperty({ type: () => [ChangeCorporateRoomResultDto] }) rooms: ChangeCorporateRoomResultDto[];
  @ApiProperty({ nullable: true, description: 'Kiểm hạn mức công ty mới (null khi bỏ công ty)' }) credit: { creditLimit: number; availableCredit: number; projectedExposure: number; exceedsLimit: boolean; requiresOverride: boolean } | null;
  @ApiProperty({ description: 'Hóa đơn điện tử của đặt phòng' }) einvoice: { issuedCount: number; draftCount: number; draftCodes: string[] };
  @ApiProperty({ nullable: true, description: 'Đã thu nhiều hơn tổng mới (không tự hoàn tiền)' }) overpaid: { paidAmount: number; excess: number } | null;
  @ApiProperty({ type: [String] }) warnings: string[];
  @ApiProperty({ type: [String], description: 'Mã cảnh báo tương ứng (COMPANY_HAS_NO_RATE_PLAN, KEPT_OWN_RATE_PLAN, EINVOICE_DRAFTS, OVERPAID)' }) warningCodes: string[];
}
