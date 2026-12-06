import { GymMembershipStatus, GymStatus } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { GymContext } from './types/gym-context.interface';
export declare class GymsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getMyGyms(userId: string): Promise<{
        gym: {
            id: string;
            status: GymStatus;
            name: string;
            slug: string;
        };
        membership: {
            id: string;
            role: import("../generated/prisma/enums").GymRole;
            status: GymMembershipStatus;
        };
    }[]>;
    resolveGymContext(userId: string, gymId: string): Promise<GymContext>;
    getCurrentGym(context: GymContext): Promise<{
        gym: {
            id: string;
            status: GymStatus;
            name: string;
            slug: string;
        };
        membership: {
            id: string;
            role: import("../generated/prisma/enums").GymRole;
            status: GymMembershipStatus;
        };
    }>;
}
