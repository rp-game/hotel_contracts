"use strict";
/**
 * Room Timeline & Analytics NATS Contracts
 *
 * Patterns:
 * - rooms.timeline.get
 * - rooms.timeline.stats
 * - rooms.status.update
 * - rooms.status.history
 * - rooms.availability.check
 * - rooms.cleaning.config.get
 * - rooms.cleaning.config.update
 * - rooms.assignment.optimize
 * - rooms.maintenance.get
 * - rooms.maintenance.schedule
 * - rooms.analytics.occupancy
 * - rooms.analytics.turnover
 * - rooms.analytics.comprehensive
 * - rooms.analytics.comparison
 * - rooms.conflicts.detect
 * - rooms.conflicts.analysis
 * - rooms.assignment
 * - rooms.settings.get
 * - rooms.settings.update
 * - rooms.status.get
 *
 * Handler: inventory-service
 * Called by: api-gateway, pricing-service
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateRoomSettingsRequest = exports.TimelinePreferencesContract = exports.AutoStatusTransitionsDto = exports.NotificationSettingsDto = exports.ViewPreferencesDto = exports.WorkingHoursByDepartmentDto = exports.WorkingHoursDto = exports.CleaningTimesDto = exports.AnalyticsComparisonResponseDto = exports.ComprehensiveAnalyticsResponseDto = exports.OccupancyForecastDto = exports.TopPerformingRoomDto = exports.RevenueBreakdownItemDto = exports.HourlyOccupancyDto = exports.RoomTypePerformanceDto = exports.DailyTrendDto = exports.RoomSuggestionDto = exports.RoomSuggestionNextBookingDto = exports.RoomSuggestionFeaturesDto = exports.GetOptimizedRoomAssignmentRequest = exports.RoomBookingAvailability = exports.ConflictInfo = exports.TimelineData = exports.RoomTypeCapacityItem = exports.RoomTypeCapacityTimeSlot = exports.TimelineSettings = exports.TimelineAutoStatusTransitions = exports.TimelineViewPreferences = exports.TimelineWorkingHours = exports.TimelineSummary = exports.TimelineDateRange = exports.RoomTimelineItem = exports.MaintenanceEvent = exports.BookingTimelineItem = exports.TimelineEvent = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * Timeline Event/Block DTO
 * Shared DTO for both NATS messages and REST API responses
 * Used in room timeline to represent bookings, maintenance, cleaning, and blocked periods
 */
class TimelineEvent {
    id;
    type;
    startTime;
    endTime;
    title;
    description;
    guestName;
    bookingId;
    status;
    guestCount;
    specialRequests;
    bookingType;
    bookingData;
}
exports.TimelineEvent = TimelineEvent;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Block ID' }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Block type', enum: ['booking', 'maintenance', 'cleaning', 'block'] }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start time (ISO datetime string)' }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "startTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End time (ISO datetime string)' }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "endTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Block title' }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Block description' }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Guest name (for bookings)' }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "guestName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Booking ID (for bookings)' }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "bookingId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Booking status (for booking blocks)', example: 'CONFIRMED' }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Number of guests (for booking blocks)' }),
    __metadata("design:type", Number)
], TimelineEvent.prototype, "guestCount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Special requests from guest (for booking blocks)', example: 'Late check-in, extra towels' }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "specialRequests", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Booking type', enum: ['HOURLY', 'OVERNIGHT'] }),
    __metadata("design:type", String)
], TimelineEvent.prototype, "bookingType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Booking metadata for timeline rendering' }),
    __metadata("design:type", Object)
], TimelineEvent.prototype, "bookingData", void 0);
class BookingTimelineItem {
    id;
    bookingCode;
    guestName;
    guestEmail;
    roomId;
    roomNumber;
    checkIn;
    checkOut;
    status;
    adultCount;
    childCount;
    specialRequests;
    totalAmount;
}
exports.BookingTimelineItem = BookingTimelineItem;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Booking ID' }),
    __metadata("design:type", String)
], BookingTimelineItem.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Booking code' }),
    __metadata("design:type", String)
], BookingTimelineItem.prototype, "bookingCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Guest name' }),
    __metadata("design:type", String)
], BookingTimelineItem.prototype, "guestName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Guest email' }),
    __metadata("design:type", String)
], BookingTimelineItem.prototype, "guestEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room ID' }),
    __metadata("design:type", String)
], BookingTimelineItem.prototype, "roomId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room number' }),
    __metadata("design:type", String)
], BookingTimelineItem.prototype, "roomNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Check-in date/time (ISO)' }),
    __metadata("design:type", String)
], BookingTimelineItem.prototype, "checkIn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Check-out date/time (ISO)' }),
    __metadata("design:type", String)
], BookingTimelineItem.prototype, "checkOut", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Booking status',
        enum: ['CONFIRMED', 'CHECKED_IN', 'DEPARTED', 'CHECKED_OUT', 'CANCELLED'],
    }),
    __metadata("design:type", String)
], BookingTimelineItem.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of adults' }),
    __metadata("design:type", Number)
], BookingTimelineItem.prototype, "adultCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of children' }),
    __metadata("design:type", Number)
], BookingTimelineItem.prototype, "childCount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Special requests' }),
    __metadata("design:type", String)
], BookingTimelineItem.prototype, "specialRequests", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total booking amount' }),
    __metadata("design:type", Number)
], BookingTimelineItem.prototype, "totalAmount", void 0);
class MaintenanceEvent {
    id;
    roomId;
    type;
    scheduledDate;
    estimatedDuration;
    description;
    priority;
    status;
    assignedTechnician;
    createdBy;
}
exports.MaintenanceEvent = MaintenanceEvent;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Maintenance event ID' }),
    __metadata("design:type", String)
], MaintenanceEvent.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room ID' }),
    __metadata("design:type", String)
], MaintenanceEvent.prototype, "roomId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Maintenance type', enum: ['ROUTINE', 'REPAIR', 'DEEP_CLEAN', 'INSPECTION'] }),
    __metadata("design:type", String)
], MaintenanceEvent.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Scheduled date (ISO)' }),
    __metadata("design:type", String)
], MaintenanceEvent.prototype, "scheduledDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Estimated duration in minutes' }),
    __metadata("design:type", Number)
], MaintenanceEvent.prototype, "estimatedDuration", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Description' }),
    __metadata("design:type", String)
], MaintenanceEvent.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Priority', enum: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'] }),
    __metadata("design:type", String)
], MaintenanceEvent.prototype, "priority", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Status', enum: ['SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'] }),
    __metadata("design:type", String)
], MaintenanceEvent.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Assigned technician' }),
    __metadata("design:type", String)
], MaintenanceEvent.prototype, "assignedTechnician", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'User ID của người tạo lịch bảo trì (BL-022)' }),
    __metadata("design:type", String)
], MaintenanceEvent.prototype, "createdBy", void 0);
/**
 * Room Timeline Item DTO
 * Shared DTO for both NATS messages and REST API responses
 * Represents a room with its timeline blocks and current status
 */
class RoomTimelineItem {
    roomId;
    roomNumber;
    floor;
    roomType;
    roomTypeId;
    status;
    timeBlocks;
    cleaningTime;
    lastCleaned;
    nextMaintenance;
    notes;
}
exports.RoomTimelineItem = RoomTimelineItem;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room ID' }),
    __metadata("design:type", String)
], RoomTimelineItem.prototype, "roomId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room number' }),
    __metadata("design:type", String)
], RoomTimelineItem.prototype, "roomNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Floor number' }),
    __metadata("design:type", Number)
], RoomTimelineItem.prototype, "floor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room type (string or object)' }),
    __metadata("design:type", String)
], RoomTimelineItem.prototype, "roomType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Room type ID' }),
    __metadata("design:type", String)
], RoomTimelineItem.prototype, "roomTypeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Room status',
        enum: ['AVAILABLE', 'OCCUPIED', 'CLEANING', 'MAINTENANCE', 'OUT_OF_ORDER']
    }),
    __metadata("design:type", String)
], RoomTimelineItem.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Time blocks for this room', type: [TimelineEvent] }),
    __metadata("design:type", Array)
], RoomTimelineItem.prototype, "timeBlocks", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Cleaning time in minutes' }),
    __metadata("design:type", Number)
], RoomTimelineItem.prototype, "cleaningTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Last cleaned timestamp (ISO datetime or null)', type: String, nullable: true }),
    __metadata("design:type", Object)
], RoomTimelineItem.prototype, "lastCleaned", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Next maintenance timestamp (ISO datetime or null)', type: String, nullable: true }),
    __metadata("design:type", Object)
], RoomTimelineItem.prototype, "nextMaintenance", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Additional notes', type: String, nullable: true }),
    __metadata("design:type", Object)
], RoomTimelineItem.prototype, "notes", void 0);
class TimelineDateRange {
    startDate;
    endDate;
}
exports.TimelineDateRange = TimelineDateRange;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Range start date (ISO)' }),
    __metadata("design:type", String)
], TimelineDateRange.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Range end date (ISO)' }),
    __metadata("design:type", String)
], TimelineDateRange.prototype, "endDate", void 0);
class TimelineSummary {
    totalRooms;
    assignedBookings;
    unassignedBookings;
    occupancyRate;
    availableRooms;
}
exports.TimelineSummary = TimelineSummary;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total rooms' }),
    __metadata("design:type", Number)
], TimelineSummary.prototype, "totalRooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Assigned bookings count' }),
    __metadata("design:type", Number)
], TimelineSummary.prototype, "assignedBookings", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unassigned bookings count' }),
    __metadata("design:type", Number)
], TimelineSummary.prototype, "unassignedBookings", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Occupancy rate (0-100)' }),
    __metadata("design:type", Number)
], TimelineSummary.prototype, "occupancyRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Available rooms count' }),
    __metadata("design:type", Number)
], TimelineSummary.prototype, "availableRooms", void 0);
class TimelineWorkingHours {
    start;
    end;
}
exports.TimelineWorkingHours = TimelineWorkingHours;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Working hours start (HH:mm)' }),
    __metadata("design:type", String)
], TimelineWorkingHours.prototype, "start", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Working hours end (HH:mm)' }),
    __metadata("design:type", String)
], TimelineWorkingHours.prototype, "end", void 0);
class TimelineViewPreferences {
    defaultView;
    showGuestNames;
    showCleaningTimes;
    showUnassignedBookings;
    showRoomTypeCapacity;
}
exports.TimelineViewPreferences = TimelineViewPreferences;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Default view type' }),
    __metadata("design:type", String)
], TimelineViewPreferences.prototype, "defaultView", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show guest names on timeline blocks' }),
    __metadata("design:type", Boolean)
], TimelineViewPreferences.prototype, "showGuestNames", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show cleaning times' }),
    __metadata("design:type", Boolean)
], TimelineViewPreferences.prototype, "showCleaningTimes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show unassigned bookings' }),
    __metadata("design:type", Boolean)
], TimelineViewPreferences.prototype, "showUnassignedBookings", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show room type capacity overview' }),
    __metadata("design:type", Boolean)
], TimelineViewPreferences.prototype, "showRoomTypeCapacity", void 0);
class TimelineAutoStatusTransitions {
    enabled;
    checkoutToCleaningDelay;
    cleaningToAvailableAuto;
}
exports.TimelineAutoStatusTransitions = TimelineAutoStatusTransitions;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether auto status transitions are enabled' }),
    __metadata("design:type", Boolean)
], TimelineAutoStatusTransitions.prototype, "enabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Delay (minutes) from checkout to cleaning' }),
    __metadata("design:type", Number)
], TimelineAutoStatusTransitions.prototype, "checkoutToCleaningDelay", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether cleaning auto-transitions to available' }),
    __metadata("design:type", Boolean)
], TimelineAutoStatusTransitions.prototype, "cleaningToAvailableAuto", void 0);
class TimelineSettings {
    defaultCleaningTime;
    workingHours;
    statusColors;
    viewPreferences;
    autoStatusTransitions;
}
exports.TimelineSettings = TimelineSettings;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Default cleaning time in minutes' }),
    __metadata("design:type", Number)
], TimelineSettings.prototype, "defaultCleaningTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Hotel working hours', type: TimelineWorkingHours }),
    __metadata("design:type", TimelineWorkingHours)
], TimelineSettings.prototype, "workingHours", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Status color map (status -> hex color)', type: 'object', additionalProperties: { type: 'string' } }),
    __metadata("design:type", Object)
], TimelineSettings.prototype, "statusColors", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'View preferences', type: TimelineViewPreferences }),
    __metadata("design:type", TimelineViewPreferences)
], TimelineSettings.prototype, "viewPreferences", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Auto status transition config', type: TimelineAutoStatusTransitions }),
    __metadata("design:type", TimelineAutoStatusTransitions)
], TimelineSettings.prototype, "autoStatusTransitions", void 0);
class RoomTypeCapacityTimeSlot {
    startTime;
    endTime;
    totalRooms;
    assignedRooms;
    reservedUnassigned;
    availableRooms;
}
exports.RoomTypeCapacityTimeSlot = RoomTypeCapacityTimeSlot;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Slot start time (ISO)' }),
    __metadata("design:type", String)
], RoomTypeCapacityTimeSlot.prototype, "startTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Slot end time (ISO)' }),
    __metadata("design:type", String)
], RoomTypeCapacityTimeSlot.prototype, "endTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total rooms of this type' }),
    __metadata("design:type", Number)
], RoomTypeCapacityTimeSlot.prototype, "totalRooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rooms assigned in this slot' }),
    __metadata("design:type", Number)
], RoomTypeCapacityTimeSlot.prototype, "assignedRooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rooms reserved but unassigned in this slot' }),
    __metadata("design:type", Number)
], RoomTypeCapacityTimeSlot.prototype, "reservedUnassigned", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Available rooms in this slot' }),
    __metadata("design:type", Number)
], RoomTypeCapacityTimeSlot.prototype, "availableRooms", void 0);
class RoomTypeCapacityItem {
    roomTypeId;
    roomTypeName;
    totalRooms;
    sortId;
    createdAt;
    timeSlots;
}
exports.RoomTypeCapacityItem = RoomTypeCapacityItem;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room type ID' }),
    __metadata("design:type", String)
], RoomTypeCapacityItem.prototype, "roomTypeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room type name' }),
    __metadata("design:type", String)
], RoomTypeCapacityItem.prototype, "roomTypeName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total rooms of this type' }),
    __metadata("design:type", Number)
], RoomTypeCapacityItem.prototype, "totalRooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer-defined display order; null = not explicitly ordered, sorts last', type: Number, nullable: true }),
    __metadata("design:type", Object)
], RoomTypeCapacityItem.prototype, "sortId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room type creation timestamp (ISO)' }),
    __metadata("design:type", String)
], RoomTypeCapacityItem.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Capacity per time slot', type: [RoomTypeCapacityTimeSlot] }),
    __metadata("design:type", Array)
], RoomTypeCapacityItem.prototype, "timeSlots", void 0);
class TimelineData {
    rooms;
    bookings;
    maintenanceEvents;
    dateRange;
    summary;
    settings;
    roomTypeCapacities;
}
exports.TimelineData = TimelineData;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Individual room timelines', type: [RoomTimelineItem] }),
    __metadata("design:type", Array)
], TimelineData.prototype, "rooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'All bookings (assigned + unassigned)', type: [BookingTimelineItem] }),
    __metadata("design:type", Array)
], TimelineData.prototype, "bookings", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Maintenance events', type: [MaintenanceEvent] }),
    __metadata("design:type", Array)
], TimelineData.prototype, "maintenanceEvents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date range for this timeline view', type: TimelineDateRange }),
    __metadata("design:type", TimelineDateRange)
], TimelineData.prototype, "dateRange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Timeline summary statistics', type: TimelineSummary }),
    __metadata("design:type", TimelineSummary)
], TimelineData.prototype, "summary", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Timeline settings and configuration', type: TimelineSettings }),
    __metadata("design:type", TimelineSettings)
], TimelineData.prototype, "settings", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room type capacity overview', type: [RoomTypeCapacityItem] }),
    __metadata("design:type", Array)
], TimelineData.prototype, "roomTypeCapacities", void 0);
class ConflictInfo {
    type;
    startDate;
    endDate;
    description;
    bookingId;
}
exports.ConflictInfo = ConflictInfo;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Conflict type (booking, maintenance, cleaning, block)', example: 'booking' }),
    __metadata("design:type", String)
], ConflictInfo.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Conflict start date (ISO datetime)', example: '2026-02-20T15:00:00.000Z' }),
    __metadata("design:type", String)
], ConflictInfo.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Conflict end date (ISO datetime)', example: '2026-02-22T11:00:00.000Z' }),
    __metadata("design:type", String)
], ConflictInfo.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Human-readable conflict description', example: 'Room already booked' }),
    __metadata("design:type", String)
], ConflictInfo.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Booking ID causing the conflict', example: 'uuid-booking-456' }),
    __metadata("design:type", String)
], ConflictInfo.prototype, "bookingId", void 0);
class RoomBookingAvailability {
    roomId;
    available;
    conflicts;
}
exports.RoomBookingAvailability = RoomBookingAvailability;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room ID', example: 'uuid-room-123' }),
    __metadata("design:type", String)
], RoomBookingAvailability.prototype, "roomId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the room is available for the requested period', example: true }),
    __metadata("design:type", Boolean)
], RoomBookingAvailability.prototype, "available", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'List of conflicts preventing availability', type: [ConflictInfo] }),
    __metadata("design:type", Array)
], RoomBookingAvailability.prototype, "conflicts", void 0);
/**
 * Get Optimized Room Assignment Request
 * Pattern: rooms.assignment.optimize
 * Used for optimizing room assignments during new booking creation
 */
class GetOptimizedRoomAssignmentRequest {
    hotelId;
    checkIn;
    checkOut;
    guestCount;
    guestPreferences;
    roomType;
}
exports.GetOptimizedRoomAssignmentRequest = GetOptimizedRoomAssignmentRequest;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Hotel ID',
        example: 'hotel-123',
    }),
    __metadata("design:type", String)
], GetOptimizedRoomAssignmentRequest.prototype, "hotelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Check-in date (ISO 8601 format)',
        example: '2026-02-20',
    }),
    __metadata("design:type", String)
], GetOptimizedRoomAssignmentRequest.prototype, "checkIn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Check-out date (ISO 8601 format)',
        example: '2026-02-25',
    }),
    __metadata("design:type", String)
], GetOptimizedRoomAssignmentRequest.prototype, "checkOut", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of guests',
        example: 2,
    }),
    __metadata("design:type", Number)
], GetOptimizedRoomAssignmentRequest.prototype, "guestCount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Guest preferences for room assignment',
        example: ['high_floor', 'view'],
        type: [String],
    }),
    __metadata("design:type", Array)
], GetOptimizedRoomAssignmentRequest.prototype, "guestPreferences", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Preferred room type',
        example: 'DELUXE',
    }),
    __metadata("design:type", String)
], GetOptimizedRoomAssignmentRequest.prototype, "roomType", void 0);
/**
 * Room physical features - typed object (replaces loose Record<string, any>)
 * Used inside RoomSuggestionDto
 */
class RoomSuggestionFeaturesDto {
    view;
    smoking;
    accessibility;
    wifi;
    minibar;
    balcony;
}
exports.RoomSuggestionFeaturesDto = RoomSuggestionFeaturesDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room view type (e.g. sea, city, garden)', example: 'sea' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RoomSuggestionFeaturesDto.prototype, "view", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether room allows smoking', example: false }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], RoomSuggestionFeaturesDto.prototype, "smoking", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether room has accessibility features', example: false }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], RoomSuggestionFeaturesDto.prototype, "accessibility", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether room has WiFi', example: true }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], RoomSuggestionFeaturesDto.prototype, "wifi", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether room has minibar', example: true }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], RoomSuggestionFeaturesDto.prototype, "minibar", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether room has balcony', example: false }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], RoomSuggestionFeaturesDto.prototype, "balcony", void 0);
/**
 * Next booking info on the room - helps assess scheduling pressure
 */
class RoomSuggestionNextBookingDto {
    checkIn;
    checkOut;
    guestName;
}
exports.RoomSuggestionNextBookingDto = RoomSuggestionNextBookingDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Next booking check-in (ISO datetime)', example: '2026-02-25T15:00:00.000Z' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RoomSuggestionNextBookingDto.prototype, "checkIn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Next booking check-out (ISO datetime)', example: '2026-02-27T11:00:00.000Z' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RoomSuggestionNextBookingDto.prototype, "checkOut", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Guest name for next booking', example: 'Nguyen Van A' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RoomSuggestionNextBookingDto.prototype, "guestName", void 0);
/**
 * Room suggestion item - response for rooms.assignment.optimize pattern
 *
 * Single source of truth for:
 * - NATS handler (inventory-service) response
 * - API Gateway REST @ApiResponse type → Swagger doc
 * - OpenAPI generated TypeScript client (frontend)
 *
 * DO NOT define local RoomSuggestion in frontend — use generated type.
 */
class RoomSuggestionDto {
    roomId;
    roomNumber;
    roomTypeId;
    roomType;
    floor;
    features;
    basePrice;
    discountedPrice;
    availabilityScore;
    preferenceMatch;
    revenueScore;
    conflictRisk;
    reasons;
    nextBooking;
}
exports.RoomSuggestionDto = RoomSuggestionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room ID (UUID)', example: 'uuid-room-123' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RoomSuggestionDto.prototype, "roomId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room number displayed to user', example: '101' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RoomSuggestionDto.prototype, "roomNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room type ID (UUID) — required for booking creation', example: 'uuid-roomtype-456' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RoomSuggestionDto.prototype, "roomTypeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room type name', example: 'Deluxe Ocean View' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RoomSuggestionDto.prototype, "roomType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Floor number', example: 3 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], RoomSuggestionDto.prototype, "floor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room physical features and amenities', type: RoomSuggestionFeaturesDto }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => RoomSuggestionFeaturesDto),
    __metadata("design:type", RoomSuggestionFeaturesDto)
], RoomSuggestionDto.prototype, "features", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Base price per night (VND)', example: 1500000 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], RoomSuggestionDto.prototype, "basePrice", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Discounted price per night when promotion applies (VND)', example: 1200000 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], RoomSuggestionDto.prototype, "discountedPrice", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Availability score 0–100 (100 = no conflicts)', example: 95 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], RoomSuggestionDto.prototype, "availabilityScore", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Guest preference match score 0–100 (100 = perfect match)', example: 80 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], RoomSuggestionDto.prototype, "preferenceMatch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Revenue optimization score 0–100 (100 = maximizes hotel revenue)', example: 70 }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], RoomSuggestionDto.prototype, "revenueScore", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Conflict risk level for this room in the requested period',
        enum: ['NONE', 'LOW', 'MEDIUM', 'HIGH'],
        example: 'NONE',
    }),
    (0, class_validator_1.IsEnum)(['NONE', 'LOW', 'MEDIUM', 'HIGH']),
    __metadata("design:type", String)
], RoomSuggestionDto.prototype, "conflictRisk", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reasons explaining why this room is suggested',
        type: [String],
        example: ['Matches sea view preference', 'High availability', 'Competitive price'],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], RoomSuggestionDto.prototype, "reasons", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Next booking after requested checkout (to assess scheduling pressure)',
        type: RoomSuggestionNextBookingDto,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => RoomSuggestionNextBookingDto),
    __metadata("design:type", RoomSuggestionNextBookingDto)
], RoomSuggestionDto.prototype, "nextBooking", void 0);
class DailyTrendDto {
    date;
    occupancyRate;
    adr;
    revpar;
    revenue;
    availableRooms;
    occupiedRooms;
}
exports.DailyTrendDto = DailyTrendDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], DailyTrendDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], DailyTrendDto.prototype, "occupancyRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], DailyTrendDto.prototype, "adr", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], DailyTrendDto.prototype, "revpar", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], DailyTrendDto.prototype, "revenue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], DailyTrendDto.prototype, "availableRooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], DailyTrendDto.prototype, "occupiedRooms", void 0);
class RoomTypePerformanceDto {
    roomType;
    totalRooms;
    occupancyRate;
    adr;
    revpar;
    revenue;
    avgBookingValue;
}
exports.RoomTypePerformanceDto = RoomTypePerformanceDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: Object }),
    __metadata("design:type", Object)
], RoomTypePerformanceDto.prototype, "roomType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RoomTypePerformanceDto.prototype, "totalRooms", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RoomTypePerformanceDto.prototype, "occupancyRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RoomTypePerformanceDto.prototype, "adr", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RoomTypePerformanceDto.prototype, "revpar", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RoomTypePerformanceDto.prototype, "revenue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RoomTypePerformanceDto.prototype, "avgBookingValue", void 0);
class HourlyOccupancyDto {
    hour;
    occupancyRate;
    checkIns;
    checkOuts;
}
exports.HourlyOccupancyDto = HourlyOccupancyDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], HourlyOccupancyDto.prototype, "hour", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], HourlyOccupancyDto.prototype, "occupancyRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], HourlyOccupancyDto.prototype, "checkIns", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], HourlyOccupancyDto.prototype, "checkOuts", void 0);
class RevenueBreakdownItemDto {
    source;
    revenue;
    percentage;
    color;
}
exports.RevenueBreakdownItemDto = RevenueBreakdownItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], RevenueBreakdownItemDto.prototype, "source", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RevenueBreakdownItemDto.prototype, "revenue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RevenueBreakdownItemDto.prototype, "percentage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], RevenueBreakdownItemDto.prototype, "color", void 0);
class TopPerformingRoomDto {
    roomNumber;
    roomType;
    revenue;
    occupancyRate;
    adr;
    totalBookings;
    avgRating;
}
exports.TopPerformingRoomDto = TopPerformingRoomDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], TopPerformingRoomDto.prototype, "roomNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], TopPerformingRoomDto.prototype, "roomType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], TopPerformingRoomDto.prototype, "revenue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], TopPerformingRoomDto.prototype, "occupancyRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], TopPerformingRoomDto.prototype, "adr", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], TopPerformingRoomDto.prototype, "totalBookings", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], TopPerformingRoomDto.prototype, "avgRating", void 0);
class OccupancyForecastDto {
    date;
    predictedOccupancy;
    predictedRevenue;
    demandLevel;
}
exports.OccupancyForecastDto = OccupancyForecastDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], OccupancyForecastDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], OccupancyForecastDto.prototype, "predictedOccupancy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], OccupancyForecastDto.prototype, "predictedRevenue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['LOW', 'MEDIUM', 'HIGH', 'PEAK'] }),
    __metadata("design:type", String)
], OccupancyForecastDto.prototype, "demandLevel", void 0);
/**
 * Comprehensive Analytics Response DTO
 * REST API response for GET /api/rooms/analytics/comprehensive
 * Used for both REST API responses and NATS messaging
 */
class ComprehensiveAnalyticsResponseDto {
    overview;
    trends;
    roomTypePerformance;
    hourlyOccupancy;
    revenueBreakdown;
    topPerformingRooms;
    cleaningMetrics;
    forecast;
}
exports.ComprehensiveAnalyticsResponseDto = ComprehensiveAnalyticsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Overview metrics with room counts and KPIs',
        type: 'object',
        properties: {
            totalRooms: { type: 'number' },
            availableRooms: { type: 'number' },
            occupiedRooms: { type: 'number' },
            outOfOrderRooms: { type: 'number' },
            occupancyRate: { type: 'number' },
            adr: { type: 'number', description: 'Average Daily Rate' },
            revpar: { type: 'number', description: 'Revenue Per Available Room' },
            totalRevenue: { type: 'number' },
            avgLengthOfStay: { type: 'number' },
            checkoutOnTime: { type: 'number' },
            cleaningEfficiency: { type: 'number' }
        }
    }),
    __metadata("design:type", Object)
], ComprehensiveAnalyticsResponseDto.prototype, "overview", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Daily trends data', type: [DailyTrendDto] }),
    __metadata("design:type", Array)
], ComprehensiveAnalyticsResponseDto.prototype, "trends", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Room type performance metrics', type: [RoomTypePerformanceDto] }),
    __metadata("design:type", Array)
], ComprehensiveAnalyticsResponseDto.prototype, "roomTypePerformance", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Hourly occupancy data', type: [HourlyOccupancyDto] }),
    __metadata("design:type", Array)
], ComprehensiveAnalyticsResponseDto.prototype, "hourlyOccupancy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Revenue breakdown by source', type: [RevenueBreakdownItemDto] }),
    __metadata("design:type", Array)
], ComprehensiveAnalyticsResponseDto.prototype, "revenueBreakdown", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Top performing rooms', type: [TopPerformingRoomDto] }),
    __metadata("design:type", Array)
], ComprehensiveAnalyticsResponseDto.prototype, "topPerformingRooms", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Cleaning metrics and efficiency',
        type: 'object',
        additionalProperties: true
    }),
    __metadata("design:type", Object)
], ComprehensiveAnalyticsResponseDto.prototype, "cleaningMetrics", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Occupancy forecast', type: [OccupancyForecastDto] }),
    __metadata("design:type", Array)
], ComprehensiveAnalyticsResponseDto.prototype, "forecast", void 0);
/**
 * Analytics Comparison Response DTO
 * REST API response for GET /api/rooms/analytics/comparison
 * Used for both REST API responses and NATS messaging
 */
class AnalyticsComparisonResponseDto {
    current;
    previous;
    growth;
}
exports.AnalyticsComparisonResponseDto = AnalyticsComparisonResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Current period analytics',
        type: 'object',
        properties: {
            occupancyRate: { type: 'number' },
            adr: { type: 'number', description: 'Average Daily Rate' },
            revpar: { type: 'number', description: 'Revenue Per Available Room' },
            revenue: { type: 'number' }
        }
    }),
    __metadata("design:type", Object)
], AnalyticsComparisonResponseDto.prototype, "current", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Previous period analytics',
        type: 'object',
        properties: {
            occupancyRate: { type: 'number' },
            adr: { type: 'number', description: 'Average Daily Rate' },
            revpar: { type: 'number', description: 'Revenue Per Available Room' },
            revenue: { type: 'number' }
        }
    }),
    __metadata("design:type", Object)
], AnalyticsComparisonResponseDto.prototype, "previous", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Growth percentage between periods',
        type: 'object',
        properties: {
            occupancyRate: { type: 'number' },
            adr: { type: 'number' },
            revpar: { type: 'number' },
            revenue: { type: 'number' }
        }
    }),
    __metadata("design:type", Object)
], AnalyticsComparisonResponseDto.prototype, "growth", void 0);
class CleaningTimesDto {
    default;
    checkout;
    maintenance;
    deep;
    inspection;
}
exports.CleaningTimesDto = CleaningTimesDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], CleaningTimesDto.prototype, "default", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], CleaningTimesDto.prototype, "checkout", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], CleaningTimesDto.prototype, "maintenance", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], CleaningTimesDto.prototype, "deep", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], CleaningTimesDto.prototype, "inspection", void 0);
class WorkingHoursDto {
    start;
    end;
}
exports.WorkingHoursDto = WorkingHoursDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], WorkingHoursDto.prototype, "start", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], WorkingHoursDto.prototype, "end", void 0);
class WorkingHoursByDepartmentDto {
    reception;
    housekeeping;
    maintenance;
}
exports.WorkingHoursByDepartmentDto = WorkingHoursByDepartmentDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => WorkingHoursDto),
    (0, swagger_1.ApiPropertyOptional)({ type: WorkingHoursDto }),
    __metadata("design:type", WorkingHoursDto)
], WorkingHoursByDepartmentDto.prototype, "reception", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => WorkingHoursDto),
    (0, swagger_1.ApiPropertyOptional)({ type: WorkingHoursDto }),
    __metadata("design:type", WorkingHoursDto)
], WorkingHoursByDepartmentDto.prototype, "housekeeping", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => WorkingHoursDto),
    (0, swagger_1.ApiPropertyOptional)({ type: WorkingHoursDto }),
    __metadata("design:type", WorkingHoursDto)
], WorkingHoursByDepartmentDto.prototype, "maintenance", void 0);
class ViewPreferencesDto {
    defaultView;
    showGuestNames;
    showCleaningTimes;
    showUnassignedBookings;
    showRoomTypeCapacity;
}
exports.ViewPreferencesDto = ViewPreferencesDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], ViewPreferencesDto.prototype, "defaultView", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], ViewPreferencesDto.prototype, "showGuestNames", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], ViewPreferencesDto.prototype, "showCleaningTimes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], ViewPreferencesDto.prototype, "showUnassignedBookings", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], ViewPreferencesDto.prototype, "showRoomTypeCapacity", void 0);
class NotificationSettingsDto {
    enableRealTime;
    occupancyThreshold;
    maintenanceAlerts;
    checkoutReminders;
}
exports.NotificationSettingsDto = NotificationSettingsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], NotificationSettingsDto.prototype, "enableRealTime", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], NotificationSettingsDto.prototype, "occupancyThreshold", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], NotificationSettingsDto.prototype, "maintenanceAlerts", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], NotificationSettingsDto.prototype, "checkoutReminders", void 0);
class AutoStatusTransitionsDto {
    enabled;
    checkoutToCleaningDelay;
    cleaningToAvailableAuto;
}
exports.AutoStatusTransitionsDto = AutoStatusTransitionsDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], AutoStatusTransitionsDto.prototype, "enabled", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Number)
], AutoStatusTransitionsDto.prototype, "checkoutToCleaningDelay", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], AutoStatusTransitionsDto.prototype, "cleaningToAvailableAuto", void 0);
class TimelinePreferencesContract {
    cleaningTimes;
    statusColors;
    workingHours;
    workingHoursByDepartment;
    viewPreferences;
    notificationSettings;
    autoStatusTransitions;
}
exports.TimelinePreferencesContract = TimelinePreferencesContract;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => CleaningTimesDto),
    (0, swagger_1.ApiPropertyOptional)({ type: CleaningTimesDto }),
    __metadata("design:type", CleaningTimesDto)
], TimelinePreferencesContract.prototype, "cleaningTimes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({ type: Object }),
    __metadata("design:type", Object)
], TimelinePreferencesContract.prototype, "statusColors", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => WorkingHoursDto),
    (0, swagger_1.ApiPropertyOptional)({ type: WorkingHoursDto }),
    __metadata("design:type", WorkingHoursDto)
], TimelinePreferencesContract.prototype, "workingHours", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => WorkingHoursByDepartmentDto),
    (0, swagger_1.ApiPropertyOptional)({ type: WorkingHoursByDepartmentDto }),
    __metadata("design:type", WorkingHoursByDepartmentDto)
], TimelinePreferencesContract.prototype, "workingHoursByDepartment", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => ViewPreferencesDto),
    (0, swagger_1.ApiPropertyOptional)({ type: ViewPreferencesDto }),
    __metadata("design:type", ViewPreferencesDto)
], TimelinePreferencesContract.prototype, "viewPreferences", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NotificationSettingsDto),
    (0, swagger_1.ApiPropertyOptional)({ type: NotificationSettingsDto }),
    __metadata("design:type", NotificationSettingsDto)
], TimelinePreferencesContract.prototype, "notificationSettings", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AutoStatusTransitionsDto),
    (0, swagger_1.ApiPropertyOptional)({ type: AutoStatusTransitionsDto }),
    __metadata("design:type", AutoStatusTransitionsDto)
], TimelinePreferencesContract.prototype, "autoStatusTransitions", void 0);
/**
 * Update Room Settings Request
 * Pattern: rooms.settings.update
 */
class UpdateRoomSettingsRequest {
    hotelId;
    settings;
}
exports.UpdateRoomSettingsRequest = UpdateRoomSettingsRequest;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({ description: 'Hotel ID', format: 'uuid' }),
    __metadata("design:type", String)
], UpdateRoomSettingsRequest.prototype, "hotelId", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => TimelinePreferencesContract),
    (0, swagger_1.ApiProperty)({ type: () => TimelinePreferencesContract, description: 'Timeline preferences configuration' }),
    __metadata("design:type", TimelinePreferencesContract)
], UpdateRoomSettingsRequest.prototype, "settings", void 0);
//# sourceMappingURL=room-timeline.nats.js.map