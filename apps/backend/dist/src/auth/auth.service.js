"use strict";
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
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = __importStar(require("bcrypt"));
const auth_constants_1 = require("./constants/auth.constants");
const client_1 = require("../generated/prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let AuthService = class AuthService {
    prisma;
    jwtService;
    bcryptSaltRounds = 12;
    bcryptMaxBytes = 72;
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async register(dto) {
        const email = dto.email.trim().toLowerCase();
        const firstName = dto.firstName.trim();
        const lastName = dto.lastName.trim();
        const gymName = dto.gymName.trim();
        const gymSlug = dto.gymSlug.trim().toLowerCase();
        if (!firstName || !lastName || !gymName || !gymSlug) {
            throw new common_1.BadRequestException('Required fields cannot be empty.');
        }
        if (email === auth_constants_1.SUPER_ADMIN_EMAIL) {
            throw new common_1.ConflictException("this email is reversed.");
        }
        this.validatePasswordBytes(dto.password);
        const [existingUser, existingGym] = await Promise.all([
            this.prisma.user.findUnique({
                where: { email },
                select: { id: true },
            }),
            this.prisma.gym.findUnique({
                where: { slug: gymSlug },
                select: { id: true },
            }),
        ]);
        if (existingUser) {
            throw new common_1.ConflictException('Email is already registered.');
        }
        if (existingGym) {
            throw new common_1.ConflictException('Gym slug is already taken.');
        }
        const passwordHash = await bcrypt.hash(dto.password, this.bcryptSaltRounds);
        try {
            const result = await this.prisma.$transaction(async (tx) => {
                const user = await tx.user.create({
                    data: {
                        firstName,
                        lastName,
                        email,
                        passwordHash,
                        phone: dto.phone?.trim() || null,
                    },
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        email: true,
                        phone: true,
                        status: true,
                        platformRole: true,
                        createdAt: true,
                    },
                });
                const gym = await tx.gym.create({
                    data: {
                        name: gymName,
                        slug: gymSlug,
                    },
                    select: {
                        id: true,
                        name: true,
                        slug: true,
                        status: true,
                    },
                });
                await tx.gymMembership.create({
                    data: {
                        userId: user.id,
                        gymId: gym.id,
                        role: client_1.GymRole.OWNER,
                        status: client_1.GymMembershipStatus.ACTIVE,
                        joinedAt: new Date(),
                    },
                });
                return { user, gym };
            });
            const accessToken = await this.generateAccessToken(result.user.id, result.user.platformRole);
            return {
                message: 'Account registered successfully.',
                accessToken,
                tokenType: 'Bearer',
                expiresIn: '15m',
                user: result.user,
                gym: result.gym,
            };
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new common_1.ConflictException('Email or gym slug is already registered.');
            }
            throw error;
        }
    }
    async login(dto) {
        const email = dto.email.trim().toLowerCase();
        this.validatePasswordBytes(dto.password);
        const user = await this.prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
                phone: true,
                passwordHash: true,
                status: true,
                platformRole: true,
            },
        });
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid email or password.');
        }
        if (user.status !== client_1.UserStatus.ACTIVE) {
            throw new common_1.UnauthorizedException('Account is not active.');
        }
        const isPasswordValid = await bcrypt.compare(dto.password, user.passwordHash);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid email or password.');
        }
        const accessToken = await this.generateAccessToken(user.id, user.platformRole);
        const safeUser = {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            status: user.status,
            platformRole: user.platformRole,
        };
        return {
            message: 'Login successful.',
            accessToken,
            tokenType: 'Bearer',
            expiresIn: '15m',
            user: safeUser,
        };
    }
    async generateAccessToken(userId, platformRole) {
        return this.jwtService.signAsync({
            sub: userId,
            userId,
            platformRole,
        });
    }
    validatePasswordBytes(password) {
        const passwordBytes = Buffer.byteLength(password, 'utf8');
        if (passwordBytes > this.bcryptMaxBytes) {
            throw new common_1.BadRequestException('Password cannot exceed 72 bytes.');
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map