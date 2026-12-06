"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GymsController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const current_gym_decorator_1 = require("./decorators/current-gym.decorator");
const gym_context_guard_1 = require("./guards/gym-context.guard");
const gyms_service_1 = require("./gyms.service");
let GymsController = class GymsController {
    gymsService;
    constructor(gymsService) {
        this.gymsService = gymsService;
    }
    getMyGyms(request) {
        if (!request.user)
            throw new common_1.UnauthorizedException('Authentication required.');
        return this.gymsService.getMyGyms(request.user.id);
    }
    getCurrentGym(context) {
        return this.gymsService.getCurrentGym(context);
    }
};
exports.GymsController = GymsController;
__decorate([
    (0, common_1.Get)('mine'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GymsController.prototype, "getMyGyms", null);
__decorate([
    (0, common_1.Get)('current'),
    (0, common_1.UseGuards)(gym_context_guard_1.GymContextGuard),
    __param(0, (0, current_gym_decorator_1.CurrentGym)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GymsController.prototype, "getCurrentGym", null);
exports.GymsController = GymsController = __decorate([
    (0, common_1.Controller)('gyms'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [gyms_service_1.GymsService])
], GymsController);
//# sourceMappingURL=gyms.controller.js.map