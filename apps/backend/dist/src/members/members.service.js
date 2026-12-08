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
exports.MembersService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const memberSelect = {
    id: true, gymId: true, firstName: true, lastName: true,
    email: true, phone: true, status: true, createdAt: true, updatedAt: true,
};
let MembersService = class MembersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(context, dto) {
        this.authorize(context);
        const data = this.profileData(dto);
        return this.prisma.member.create({
            data: { ...data, firstName: dto.firstName.trim(), lastName: dto.lastName.trim(), gymId: context.gymId },
            select: memberSelect,
        });
    }
    async list(context, query) {
        this.authorize(context);
        const search = query.search?.trim();
        const where = {
            gymId: context.gymId,
            ...(query.status ? { status: query.status } : {}),
            ...(search ? { OR: ['firstName', 'lastName', 'email', 'phone'].map((field) => ({
                    [field]: { contains: search, mode: 'insensitive' },
                })) } : {}),
        };
        const [items, total] = await this.prisma.$transaction([
            this.prisma.member.findMany({
                where, select: memberSelect, orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
                skip: (query.page - 1) * query.limit, take: query.limit,
            }),
            this.prisma.member.count({ where }),
        ], { isolationLevel: client_1.Prisma.TransactionIsolationLevel.RepeatableRead });
        return { items, total, page: query.page, limit: query.limit, totalPages: Math.ceil(total / query.limit) };
    }
    async get(context, id) {
        this.authorize(context);
        return this.findMember(context, id);
    }
    async update(context, id, dto) {
        this.authorize(context);
        await this.findMember(context, id);
        const data = this.profileData(dto);
        if (Object.keys(data).length === 0)
            throw new common_1.BadRequestException('At least one profile field is required.');
        return this.updateMember(context, id, data);
    }
    async changeStatus(context, id, dto) {
        this.authorize(context, true);
        const member = await this.findMember(context, id);
        if (member.status === dto.status)
            return member;
        return this.updateMember(context, id, { status: dto.status });
    }
    authorize(context, statusChange = false) {
        const allowed = statusChange
            ? [client_1.GymRole.OWNER, client_1.GymRole.ADMIN, client_1.GymRole.MANAGER]
            : [client_1.GymRole.OWNER, client_1.GymRole.ADMIN, client_1.GymRole.MANAGER, client_1.GymRole.RECEPTIONIST];
        if (!allowed.includes(context.role))
            throw new common_1.ForbiddenException('You cannot perform this member operation.');
    }
    async findMember(context, id) {
        const member = await this.prisma.member.findUnique({
            where: { id_gymId: { id, gymId: context.gymId } }, select: memberSelect,
        });
        if (!member)
            throw new common_1.NotFoundException('Member not found.');
        return member;
    }
    profileData(dto) {
        return {
            ...(dto.firstName !== undefined ? { firstName: dto.firstName.trim() } : {}),
            ...(dto.lastName !== undefined ? { lastName: dto.lastName.trim() } : {}),
            ...(dto.email !== undefined ? { email: dto.email === null ? null : dto.email.trim().toLowerCase() } : {}),
            ...(dto.phone !== undefined ? { phone: dto.phone === null ? null : dto.phone.trim() } : {}),
        };
    }
    async updateMember(context, id, data) {
        try {
            return await this.prisma.member.update({
                where: { id_gymId: { id, gymId: context.gymId } }, data, select: memberSelect,
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
                throw new common_1.NotFoundException('Member not found.');
            }
            throw error;
        }
    }
};
exports.MembersService = MembersService;
exports.MembersService = MembersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MembersService);
//# sourceMappingURL=members.service.js.map