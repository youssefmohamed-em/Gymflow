import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
            status: import("../generated/prisma/enums").UserStatus;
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
}
