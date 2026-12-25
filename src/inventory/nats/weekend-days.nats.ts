/**
 * BL-274: ngày cuối tuần theo khách sạn / chuỗi / hệ thống. Thứ theo ISO: 1=Thứ 2 … 7=Chủ nhật.
 * "Cuối tuần" = đêm lưu trú bắt đầu vào ngày đó. Thứ tự lấy: khách sạn → chuỗi → mặc định hệ thống.
 */
export const WEEKEND_DAYS_PATTERNS = {
  GET: 'inventory.weekend-days.get',
  SET: 'inventory.weekend-days.set',
} as const;

export const DEFAULT_WEEKEND_DAYS: readonly number[] = [5, 6];

export type WeekendDaysSource = 'HOTEL' | 'CHAIN' | 'SYSTEM';

export interface WeekendDaysHotel {
  hotelId: string;
  name: string;
  tenantId: string;
  /** null = kế thừa chuỗi/hệ thống */
  own: number[] | null;
}

export interface WeekendDaysResponse {
  hotelId: string | null;
  effective: number[];
  source: WeekendDaysSource;
  /** Khai riêng của khách sạn */
  hotel: number[] | null;
  /** Khai của chuỗi */
  chain: number[] | null;
  chainId: string | null;
  /** Chỉ trả khi không truyền hotelId: các khách sạn của chuỗi */
  hotels?: WeekendDaysHotel[];
}

export interface GetWeekendDaysNatsRequest {
  /** Bỏ trống chỉ dùng cho gọi nội bộ giữa service (không kiểm quyền sở hữu) */
  tenantId?: string;
  /** Bỏ trống = cấu hình chuỗi của tenant */
  hotelId?: string;
}

export interface SetWeekendDaysNatsRequest {
  tenantId: string;
  /** Bỏ trống = đặt cho chuỗi */
  hotelId?: string;
  /** null = xoá khai riêng, kế thừa lại */
  weekendDays: number[] | null;
  updatedBy?: string;
}
