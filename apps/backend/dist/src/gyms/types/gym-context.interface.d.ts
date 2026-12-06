import type { Request } from 'express';
import type { GymMembershipStatus, GymRole, GymStatus } from '../../generated/prisma/client';
import type { JwtStrategy } from '../../auth/strategies/jwt.strategy';
export interface GymContext {
    readonly gymId: string;
    readonly userId: string;
    readonly membershipId: string;
    readonly role: GymRole;
    readonly membershipStatus: GymMembershipStatus;
    readonly gymStatus: GymStatus;
}
export interface GymRequest extends Request {
    user?: Awaited<ReturnType<JwtStrategy['validate']>>;
    gymContext?: GymContext;
}
