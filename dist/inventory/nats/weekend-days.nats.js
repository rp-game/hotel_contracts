"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_WEEKEND_DAYS = exports.WEEKEND_DAYS_PATTERNS = void 0;
/**
 * BL-274: ngày cuối tuần theo khách sạn / chuỗi / hệ thống. Thứ theo ISO: 1=Thứ 2 … 7=Chủ nhật.
 * "Cuối tuần" = đêm lưu trú bắt đầu vào ngày đó. Thứ tự lấy: khách sạn → chuỗi → mặc định hệ thống.
 */
exports.WEEKEND_DAYS_PATTERNS = {
    GET: 'inventory.weekend-days.get',
    SET: 'inventory.weekend-days.set',
};
exports.DEFAULT_WEEKEND_DAYS = [5, 6];
//# sourceMappingURL=weekend-days.nats.js.map