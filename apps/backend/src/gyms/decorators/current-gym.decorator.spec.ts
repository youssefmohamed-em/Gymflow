/// <reference types="jest" />
import { ExecutionContext, InternalServerErrorException } from '@nestjs/common';
import { ROUTE_ARGS_METADATA } from '@nestjs/common/constants';
import { GymMembershipStatus, GymRole, GymStatus } from '../../generated/prisma/client';
import { GymsController } from '../gyms.controller';
import type { GymContext } from '../types/gym-context.interface';

describe('CurrentGym decorator', () => {
  const metadata = Reflect.getMetadata(ROUTE_ARGS_METADATA, GymsController, 'getCurrentGym') as
    Record<string, { factory: (data: unknown, ctx: ExecutionContext) => GymContext }>;
  const factory = Object.values(metadata)[0].factory;
  const gym: GymContext = { gymId: 'gym-1', userId: 'user-1', membershipId: 'membership-1',
    role: GymRole.OWNER, membershipStatus: GymMembershipStatus.ACTIVE, gymStatus: GymStatus.ACTIVE };
  const executionContext = (gymContext?: GymContext): ExecutionContext => ({
    switchToHttp: () => ({ getRequest: () => ({ gymContext }) }),
  }) as ExecutionContext;

  it('returns the already verified context', () => {
    expect(factory(undefined, executionContext(gym))).toBe(gym);
  });
  it('throws an internal error if the guard did not attach context', () => {
    expect(() => factory(undefined, executionContext())).toThrow(InternalServerErrorException);
  });
});
