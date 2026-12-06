/// <reference types="jest" />
import { BadRequestException, ExecutionContext, ForbiddenException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { GymMembershipStatus, GymRole, GymStatus, PlatformRole, UserStatus } from '../../generated/prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { GymsService } from '../gyms.service';
import { GymContextGuard } from './gym-context.guard';
import type { GymRequest } from '../types/gym-context.interface';

describe('GymContextGuard with membership service', () => {
  const gymId = `c${'a'.repeat(24)}`;
  const user = { id: 'user-1', firstName: 'Test', lastName: 'User', email: 'test@example.com',
    phone: null, status: UserStatus.ACTIVE, platformRole: PlatformRole.USER };
  const prisma = { gymMembership: { findUnique: jest.fn() }, gym: { findUnique: jest.fn() } };
  const service = new GymsService(prisma as unknown as PrismaService);
  const guard = new GymContextGuard(service);
  let req: GymRequest;
  let context: ExecutionContext;
  const membership = { id: 'membership-1', userId: user.id, gymId, role: GymRole.OWNER,
    status: GymMembershipStatus.ACTIVE, gym: { status: GymStatus.ACTIVE } };

  beforeEach(() => {
    jest.resetAllMocks();
    prisma.gymMembership.findUnique.mockResolvedValue(membership);
    req = { user, headers: { 'x-gym-id': gymId } } as unknown as GymRequest;
    context = { switchToHttp: () => ({ getRequest: () => req }) } as ExecutionContext;
  });

  it('rejects missing authentication before querying', async () => {
    delete req.user;
    await expect(guard.canActivate(context)).rejects.toThrow(UnauthorizedException);
    expect(prisma.gymMembership.findUnique).not.toHaveBeenCalled();
  });
  it('rejects missing gym header', async () => {
    delete req.headers['x-gym-id'];
    await expect(guard.canActivate(context)).rejects.toThrow(BadRequestException);
    expect(prisma.gymMembership.findUnique).not.toHaveBeenCalled();
  });
  it.each(['', 'invalid', '123e4567-e89b-12d3-a456-426614174000', ` ${gymId}`, `${gymId},${gymId}`, [gymId, gymId]])(
    'rejects malformed header %p', async (header) => {
      req.headers['x-gym-id'] = header;
      await expect(guard.canActivate(context)).rejects.toThrow(BadRequestException);
      expect(prisma.gymMembership.findUnique).not.toHaveBeenCalled();
    },
  );
  it('returns 404 when gym does not exist', async () => {
    prisma.gymMembership.findUnique.mockResolvedValue(null);
    prisma.gym.findUnique.mockResolvedValue(null);
    await expect(guard.canActivate(context)).rejects.toThrow(NotFoundException);
    expect(req.gymContext).toBeUndefined();
  });
  it('returns 403 for a nonmember, including SUPER_ADMIN', async () => {
    req.user = { ...user, platformRole: PlatformRole.SUPER_ADMIN };
    prisma.gymMembership.findUnique.mockResolvedValue(null);
    prisma.gym.findUnique.mockResolvedValue({ id: gymId });
    await expect(guard.canActivate(context)).rejects.toThrow(ForbiddenException);
    expect(req.gymContext).toBeUndefined();
  });
  it.each([GymMembershipStatus.INVITED, GymMembershipStatus.SUSPENDED])('rejects %s membership', async (status) => {
    prisma.gymMembership.findUnique.mockResolvedValue({ ...membership, status });
    await expect(guard.canActivate(context)).rejects.toThrow(ForbiddenException);
    expect(req.gymContext).toBeUndefined();
  });
  it.each([GymStatus.SUSPENDED, GymStatus.CANCELLED])('rejects %s gym', async (status) => {
    prisma.gymMembership.findUnique.mockResolvedValue({ ...membership, gym: { status } });
    await expect(guard.canActivate(context)).rejects.toThrow(ForbiddenException);
  });
  it.each(Object.values(GymRole))('accepts active %s membership and attaches only verified fields', async (role) => {
    prisma.gymMembership.findUnique.mockResolvedValue({ ...membership, role });
    req.body = { userId: 'victim', gymId: 'untrusted' };
    expect(await guard.canActivate(context)).toBe(true);
    expect(req.gymContext).toEqual({ gymId, userId: user.id, membershipId: membership.id,
      role, membershipStatus: GymMembershipStatus.ACTIVE, gymStatus: GymStatus.ACTIVE });
    expect(prisma.gymMembership.findUnique).toHaveBeenCalledWith({
      where: { userId_gymId: { userId: user.id, gymId } },
      select: { id: true, userId: true, gymId: true, role: true, status: true, gym: { select: { status: true } } },
    });
    expect(prisma.gym.findUnique).not.toHaveBeenCalled();
    expect(Object.isFrozen(req.gymContext)).toBe(true);
  });
  it('allows a trial gym', async () => {
    prisma.gymMembership.findUnique.mockResolvedValue({ ...membership, gym: { status: GymStatus.TRIAL } });
    expect(await guard.canActivate(context)).toBe(true);
    expect(req.gymContext?.gymStatus).toBe(GymStatus.TRIAL);
  });
  it('clears a previously attached context if revalidation fails', async () => {
    await guard.canActivate(context);
    prisma.gymMembership.findUnique.mockResolvedValue(null);
    prisma.gym.findUnique.mockResolvedValue({ id: gymId });
    await expect(guard.canActivate(context)).rejects.toThrow(ForbiddenException);
    expect(req.gymContext).toBeUndefined();
  });
});
