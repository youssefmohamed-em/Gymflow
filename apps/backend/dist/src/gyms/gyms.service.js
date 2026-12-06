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
exports.GymsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const safeGymSelect = {
    id: true,
    name: true,
    slug: true,
    status: true,
};
let GymsService = class GymsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getMyGyms(userId) {
        const memberships = await this.prisma.gymMembership.findMany({
            where: { userId },
            select: {
                id: true,
                role: true,
                status: true,
                gym: { select: safeGymSelect },
            },
            orderBy: { createdAt: 'asc' },
        });
        return memberships.map(({ gym, id, role, status }) => ({
            gym,
            membership: { id, role, status },
        }));
    }
    async resolveGymContext(userId, gymId) {
        const membership = await this.prisma.gymMembership.findUnique({
            where: { userId_gymId: { userId, gymId } },
            select: {
                id: true,
                userId: true,
                gymId: true,
                role: true,
                status: true,
                gym: { select: { status: true } },
            },
        });
        if (!membership) {
            const gym = await this.prisma.gym.findUnique({
                where: { id: gymId },
                select: { id: true },
            });
            if (!gym)
                throw new common_1.NotFoundException('Gym not found.');
            throw new common_1.ForbiddenException('You are not a member of this gym.');
        }
        if (membership.status !== client_1.GymMembershipStatus.ACTIVE) {
            throw new common_1.ForbiddenException('Gym membership is not active.');
        }
        if (membership.gym.status !== client_1.GymStatus.TRIAL && membership.gym.status !== client_1.GymStatus.ACTIVE) {
            throw new common_1.ForbiddenException('Gym is not operational.');
        }
        return Object.freeze({
            gymId: membership.gymId,
            userId: membership.userId,
            membershipId: membership.id,
            role: membership.role,
            membershipStatus: membership.status,
            gymStatus: membership.gym.status,
        });
    }
    async getCurrentGym(context) {
        const gym = await this.prisma.gym.findUnique({
            where: { id: context.gymId },
            select: safeGymSelect,
        });
        if (!gym)
            throw new common_1.NotFoundException('Gym not found.');
        return {
            gym,
            membership: {
                id: context.membershipId,
                role: context.role,
                status: context.membershipStatus,
            },
        };
    }
};
exports.GymsService = GymsService;
exports.GymsService = GymsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GymsService);
//# sourceMappingURL=gyms.service.js.map