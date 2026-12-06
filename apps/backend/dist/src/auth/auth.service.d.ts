import { JwtService } from '@nestjs/jwt';
import { UserStatus } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    private readonly bcryptSaltRounds;
    private readonly bcryptMaxBytes;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
        message: string;
        accessToken: string;
        tokenType: string;
        expiresIn: string;
        user: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
            phone: string | null;
            status: UserStatus;
            platformRole: import("../generated/prisma/enums").PlatformRole;
            createdAt: Date;
        };
        gym: {
            id: string;
            status: import("../generated/prisma/enums").GymStatus;
            name: string;
            slug: string;
        };
    }>;
    login(dto: LoginDto): Promise<{
        message: string;
        accessToken: string;
        tokenType: string;
        expiresIn: string;
        user: {
            id: string;
            firstName: string;
            lastName: string;
            email: string;
            phone: string | null;
            status: "ACTIVE";
            platformRole: import("../generated/prisma/enums").PlatformRole;
        };
    }>;
    private generateAccessToken;
    private validatePasswordBytes;
}
