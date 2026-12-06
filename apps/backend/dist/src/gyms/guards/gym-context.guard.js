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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GymContextGuard = void 0;
const common_1 = require("@nestjs/common");
const gyms_service_1 = require("../gyms.service");
let GymContextGuard = class GymContextGuard {
    gymsService;
    constructor(gymsService) {
        this.gymsService = gymsService;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        delete request.gymContext;
        if (!request.user?.id)
            throw new common_1.UnauthorizedException('Authentication required.');
        const gymId = request.headers['x-gym-id'];
        if (gymId === undefined)
            throw new common_1.BadRequestException('X-Gym-Id is required.');
        if (typeof gymId !== 'string' || !/^c[a-z0-9]{24}$/.test(gymId)) {
            throw new common_1.BadRequestException('X-Gym-Id must be a valid CUID.');
        }
        request.gymContext = await this.gymsService.resolveGymContext(request.user.id, gymId);
        return true;
    }
};
exports.GymContextGuard = GymContextGuard;
exports.GymContextGuard = GymContextGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [gyms_service_1.GymsService])
], GymContextGuard);
//# sourceMappingURL=gym-context.guard.js.map