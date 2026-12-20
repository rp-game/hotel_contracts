"use strict";
/**
 * Booking Domain - REST API DTOs
 *
 * These classes define the request/response shapes for REST API endpoints.
 * They include class-validator decorators for input validation and @ApiProperty for Swagger.
 *
 * Routes: /bookings, /bookings/:id, /bookings/unassigned, etc.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
__exportStar(require("./unassigned-bookings.rest"), exports);
__exportStar(require("./checkout.dto"), exports);
__exportStar(require("./add-payment.dto"), exports);
__exportStar(require("./void-payment.dto"), exports);
__exportStar(require("./change-corporate.dto"), exports);
//# sourceMappingURL=index.js.map