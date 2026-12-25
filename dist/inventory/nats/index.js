"use strict";
/**
 * Inventory Domain NATS Message Contracts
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
__exportStar(require("./get-room-availability.nats"), exports);
__exportStar(require("./update-room-status.nats"), exports);
__exportStar(require("./room-availability.nats"), exports);
__exportStar(require("./room-type.nats"), exports);
__exportStar(require("./room-assignment.nats"), exports);
__exportStar(require("./room.nats"), exports);
__exportStar(require("./hotel.nats"), exports);
__exportStar(require("./room-timeline.nats"), exports);
__exportStar(require("./room-move-events.nats"), exports);
__exportStar(require("./room-status.nats"), exports);
__exportStar(require("./room-type-search.nats"), exports);
__exportStar(require("./room-type-list.nats"), exports);
__exportStar(require("./province.nats"), exports);
__exportStar(require("./hotel-search.nats"), exports);
__exportStar(require("./hotel-broker-sales.nats"), exports);
__exportStar(require("./hotel-status.nats"), exports);
__exportStar(require("./booking-status-colors.nats"), exports);
__exportStar(require("./weekend-days.nats"), exports);
//# sourceMappingURL=index.js.map