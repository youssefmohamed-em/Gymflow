/// <reference types="jest" />
import { NotFoundException } from '@nestjs/common';
import { GymMembershipStatus, GymRole, GymStatus } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { GymsService } from './gyms.service';
import type { GymContext } from './types/gym-context.interface';

describe('GymsService', () => {
  const prisma = { gymMembership: { findMany: jest.fn(), findUnique: jest.fn() }, gym: { findUnique: jest.fn() } };
  const service = new GymsService(prisma as unknown as PrismaService);
  const gym = { id: 'gym-1', name: 'Test Gym', slug: 'test-gym', status: GymStatus.ACTIVE };
  const context: GymContext = { gymId: gym.id, userId: 'user-1', membershipId: 'membership-1',
    role: GymRole.OWNER, membershipStatus: GymMembershipStatus.ACTIVE, gymStatus: GymStatus.ACTIVE };
  const safeSelect = { id: true, name: true, slug: true, status: true };

  beforeEach(() => jest.resetAllMocks());

  it('lists only the authenticated user memberships, including invited and suspended', async () => {
    const memberships = Object.values(GymMembershipStatus).map((status) => ({
      id: `membership-${status}`, role: GymRole.ADMIN, status, gym,
    }));
    prisma.gymMembership.findMany.mockResolvedValue(memberships);
    expect(await service.getMyGyms(context.userId)).toEqual(memberships.map(({ id, role, status }) => ({
      gym, membership: { id, role, status },
    })));
    expect(prisma.gymMembership.findMany).toHaveBeenCalledWith({ where: { userId: context.userId },
      select: { id: true, role: true, status: true, gym: { select: safeSelect } }, orderBy: { createdAt: 'asc' } });
  });
  it('returns an empty list for a user without memberships', async () => {
    prisma.gymMembership.findMany.mockResolvedValue([]);
    expect(await service.getMyGyms('no-memberships')).toEqual([]);
  });
  it('uses only the verified context to return current gym and membership', async () => {
    prisma.gym.findUnique.mockResolvedValue(gym);
    expect(await service.getCurrentGym(context)).toEqual({ gym,
      membership: { id: context.membershipId, role: context.role, status: context.membershipStatus } });
    expect(prisma.gym.findUnique).toHaveBeenCalledWith({ where: { id: context.gymId }, select: safeSelect });
    expect(prisma.gymMembership.findUnique).not.toHaveBeenCalled();
  });
  it('handles a gym removed after guard validation', async () => {
    prisma.gym.findUnique.mockResolvedValue(null);
    await expect(service.getCurrentGym(context)).rejects.toThrow(NotFoundException);
  });
});
