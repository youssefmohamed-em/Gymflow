import { GymsService } from './gyms.service';
import type { GymContext, GymRequest } from './types/gym-context.interface';
export declare class GymsController {
    private readonly gymsService;
    constructor(gymsService: GymsService);
    getMyGyms(request: GymRequest): Promise<{
        gym: {
            id: string;
            status: import("../generated/prisma/enums").GymStatus;
            name: string;
            slug: string;
        };
        membership: {
            id: string;
            role: import("../generated/prisma/enums").GymRole;
            status: import("../generated/prisma/enums").GymMembershipStatus;
        };
    }[]>;
    getCurrentGym(context: GymContext): Promise<{
        gym: {
            id: string;
            status: import("../generated/prisma/enums").GymStatus;
            name: string;
            slug: string;
        };
        membership: {
            id: string;
            role: import("../generated/prisma/enums").GymRole;
            status: import("../generated/prisma/enums").GymMembershipStatus;
        };
    }>;
}
