"use strict";
/**
 * Travel Agent Domain Enums
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.BrokerAccessStatus = exports.BrokerPermission = exports.CommissionRecordStatus = exports.CommissionType = exports.TravelAgentStatus = void 0;
var TravelAgentStatus;
(function (TravelAgentStatus) {
    TravelAgentStatus["ACTIVE"] = "ACTIVE";
    TravelAgentStatus["INACTIVE"] = "INACTIVE";
    TravelAgentStatus["SUSPENDED"] = "SUSPENDED";
    /** CTV vừa đăng ký qua Zalo Mini App, chờ khách sạn duyệt */
    TravelAgentStatus["PENDING"] = "PENDING";
    TravelAgentStatus["REJECTED"] = "REJECTED";
})(TravelAgentStatus || (exports.TravelAgentStatus = TravelAgentStatus = {}));
var CommissionType;
(function (CommissionType) {
    CommissionType["PERCENTAGE"] = "PERCENTAGE";
    CommissionType["FLAT_PER_NIGHT"] = "FLAT_PER_NIGHT";
    CommissionType["FLAT_PER_STAY"] = "FLAT_PER_STAY";
})(CommissionType || (exports.CommissionType = CommissionType = {}));
var CommissionRecordStatus;
(function (CommissionRecordStatus) {
    CommissionRecordStatus["PENDING"] = "PENDING";
    CommissionRecordStatus["APPROVED"] = "APPROVED";
    CommissionRecordStatus["PAID"] = "PAID";
    CommissionRecordStatus["ON_HOLD"] = "ON_HOLD";
    CommissionRecordStatus["CANCELLED"] = "CANCELLED";
})(CommissionRecordStatus || (exports.CommissionRecordStatus = CommissionRecordStatus = {}));
/** Quyền của CTV tại một khách sạn (BOOK bao gồm VIEW; REFER cấp độc lập) */
var BrokerPermission;
(function (BrokerPermission) {
    BrokerPermission["REFER"] = "REFER";
    BrokerPermission["VIEW"] = "VIEW";
    BrokerPermission["BOOK"] = "BOOK";
})(BrokerPermission || (exports.BrokerPermission = BrokerPermission = {}));
var BrokerAccessStatus;
(function (BrokerAccessStatus) {
    BrokerAccessStatus["REQUESTED"] = "REQUESTED";
    BrokerAccessStatus["ACTIVE"] = "ACTIVE";
    BrokerAccessStatus["REJECTED"] = "REJECTED";
    BrokerAccessStatus["REVOKED"] = "REVOKED";
})(BrokerAccessStatus || (exports.BrokerAccessStatus = BrokerAccessStatus = {}));
//# sourceMappingURL=travel-agent.enum.js.map