/**
 * Rates Core Types
 *
 * Shared types for core rate management patterns.
 * Handles base rates, restrictions, and dynamic calculations.
 */

import { ApiProperty } from '@nestjs/swagger';

/**
 * Rate restriction (min stay, closed to arrival, etc.)
 */
export class RateRestrictionDto {
  @ApiProperty({ description: 'Minimum stay requirement', required: false })
  minStay?: number;

  @ApiProperty({ description: 'Maximum stay limit', required: false })
  maxStay?: number;

  @ApiProperty({ description: 'Closed to arrival', required: false })
  closedToArrival?: boolean;

  @ApiProperty({ description: 'Closed to departure', required: false })
  closedToDeparture?: boolean;

  @ApiProperty({ description: 'Stop sell flag', required: false })
  stopSell?: boolean;
}

/**
 * Base rate entity
 */
export class Rate {
  @ApiProperty({ description: 'Rate ID' })
  id: string;

  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'Room type ID' })
  roomTypeId: string;

  @ApiProperty({ description: 'Rate plan ID', required: false })
  ratePlanId?: string;

  @ApiProperty({ description: 'Base price' })
  basePrice: number;

  @ApiProperty({ description: 'Start date' })
  startDate: string;

  @ApiProperty({ description: 'End date' })
  endDate: string;

  @ApiProperty({ description: 'Currency code' })
  currency: string;

  @ApiProperty({ description: 'Rate status', enum: ['ACTIVE', 'INACTIVE', 'ARCHIVED'] })
  status: RateStatus;

  @ApiProperty({ description: 'Length of stay rules', type: RateRestrictionDto, required: false })
  lengthOfStayRules?: RateRestrictionDto;

  @ApiProperty({ description: 'Extra adult charge', required: false })
  extraAdultCharge?: number;

  @ApiProperty({ description: 'Extra child charge', required: false })
  extraChildCharge?: number;

  @ApiProperty({ description: 'Is active flag' })
  isActive: boolean;

  @ApiProperty({ description: 'Created at timestamp' })
  createdAt: string;

  @ApiProperty({ description: 'Updated at timestamp' })
  updatedAt: string;
}

/**
 * Rate status
 */
export type RateStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

/**
 * For backward compatibility, alias RateRestrictionDto to RateRestriction
 */
export type RateRestriction = RateRestrictionDto;

/**
 * Rate history entry
 */
export interface RateHistory {
  id: string;
  rateId: string;
  previousPrice: number;
  newPrice: number;
  changedBy: string;
  changeReason?: string;
  changedAt: string;
}

/**
 * Tax breakdown item (service charge or VAT)
 */
export class TaxBreakdownItem {
  @ApiProperty({ description: 'Tax rate in percentage', example: 8 })
  rate: number;

  @ApiProperty({ description: 'Calculated tax amount', example: 84000 })
  amount: number;
}

/**
 * Structured tax breakdown for rate calculations
 */
export class RateTaxBreakdown {
  @ApiProperty({ description: 'Service charge breakdown', type: TaxBreakdownItem })
  serviceCharge: TaxBreakdownItem;

  @ApiProperty({ description: 'VAT breakdown', type: TaxBreakdownItem })
  vat: TaxBreakdownItem;
}

/**
 * Rate breakdown details
 */
export class RateBreakdown {
  @ApiProperty({ description: 'Base amount' })
  baseAmount: number | string;

  @ApiProperty({ description: 'Seasonal adjustment' })
  seasonalAdjustment: number;

  @ApiProperty({ description: 'Occupancy adjustment' })
  occupancyAdjustment: number;

  @ApiProperty({ description: 'Length of stay discount' })
  lengthOfStayDiscount: number;

  @ApiProperty({ description: 'Promotion discount (trung bình một đêm/giờ)' })
  promotionDiscount: number;

  @ApiProperty({ description: 'Tổng tiền giảm khuyến mãi của cả kỳ (số âm, chưa thuế)', required: false })
  promotionDiscountTotal?: number;

  @ApiProperty({ description: 'Khuyến mãi đã áp và tổng tiền giảm của từng cái (số dương)', required: false })
  appliedPromotions?: { promotionId: string; code: string; discountType: string; amount: number }[];

  @ApiProperty({ description: 'Yield adjustment' })
  yieldAdjustment: number;

  @ApiProperty({ description: 'Advance booking discount' })
  advanceBookingDiscount: number;

  @ApiProperty({ description: 'Last minute discount' })
  lastMinuteDiscount: number;

  @ApiProperty({ description: 'Total tax amount (serviceCharge + VAT). See taxBreakdown for per-type detail.' })
  taxes: number;

  @ApiProperty({ description: 'Detailed tax breakdown by type', type: RateTaxBreakdown, required: false })
  taxBreakdown?: RateTaxBreakdown;

  @ApiProperty({ description: 'Gross amount (calculatedRate + taxes)', required: false })
  grossAmount?: number;

  @ApiProperty({ description: 'Per-night net rates used in calculation', type: [Number], required: false })
  perNightRates?: number[];

  @ApiProperty({ description: 'Rate plan derivation adjustment details', required: false })
  ratePlanAdjustment?: {
    ratePlanId: string;
    ratePlanName: string;
    type: 'PERCENTAGE' | 'AMOUNT';
    value: number;
    originalAmount: number;
    adjustedAmount: number;
    /** @deprecated Use originalAmount. Kept for backward compatibility with e2e tests */
    originalTotal?: number;
    /** @deprecated Use adjustedAmount. Kept for backward compatibility with e2e tests */
    adjustedTotal?: number;
  };
}

/**
 * Dynamic rate calculation result
 */
export class DynamicRateCalculation {
  @ApiProperty({ description: 'Tenant ID' })
  tenantId: string;

  @ApiProperty({ description: 'Hotel ID' })
  hotelId: string;

  @ApiProperty({ description: 'Room type ID' })
  roomTypeId: string;

  @ApiProperty({ description: 'Check-in date' })
  checkIn: string;

  @ApiProperty({ description: 'Check-out date' })
  checkOut: string;

  @ApiProperty({ description: 'Number of guests' })
  guests: number;

  @ApiProperty({ description: 'Number of nights (for overnight bookings)' })
  nights: number;

  @ApiProperty({ description: 'Number of units (nights for overnight, hours for hourly)' })
  units: number;

  @ApiProperty({ description: 'Base rate per night/hour' })
  baseRate: number | string;

  @ApiProperty({ description: 'Final calculated rate' })
  calculatedRate: number;

  @ApiProperty({ description: 'Currency code' })
  currency: string;

  @ApiProperty({ description: 'Rate breakdown details', type: RateBreakdown })
  breakdown: RateBreakdown;

  @ApiProperty({ description: 'Adjustment details', type: [String] })
  adjustmentDetails: string[];
}

/**
 * Tax breakdown
 */
export interface TaxBreakdown {
  taxName: string;
  taxRate: number;
  taxAmount: number;
}

/**
 * Daily rate breakdown
 */
export interface DailyRateBreakdown {
  date: string;
  rate: number;
  adjustments: RateAdjustment[];
  total: number;
}

/**
 * Rate adjustment
 */
export interface RateAdjustment {
  type: 'OCCUPANCY' | 'SEASONAL' | 'LOS' | 'PROMOTION' | 'EXTRA_PERSON' | 'MEAL_PLAN';
  value: number;
  description: string;
}

/**
 * Bulk create rates result
 */
export interface BulkCreateRatesResult {
  created: number;
  updated: number;
  failed: number;
  errors: string[];
}

/**
 * Bulk update rates result
 */
export interface BulkUpdateRatesResult {
  updated: number;
  failed: number;
  errors: string[];
}
