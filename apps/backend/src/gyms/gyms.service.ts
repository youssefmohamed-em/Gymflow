import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { GymMembershipStatus, GymStatus, Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { GymContext } from './types/gym-context.interface';

const safeGymSelect = {
  id: true,
  name: true,
  slug: true,
  status: true,
} satisfies Prisma.GymSelect;

@Injectable()
export class GymsService {
  constructor(private readonly prisma: PrismaService) {}

  async getMyGyms(userId: string) {
    const memberships = await this.prisma.gymMembership.findMany({
      where: { userId },
      select: {
        id: true,
        role: true,
        status: true,
        gym: { select: safeGymSelect },
      },
      orderBy: { createdAt: 'asc' },
    });

    return memberships.map(({ gym, id, role, status }) => ({
      gym,
      membership: { id, role, status },
    }));
  }

  // Called by GymContextGuard; no caller-supplied role or membership is trusted.
  async resolveGymContext(userId: string, gymId: string): Promise<GymContext> {
    const membership = await this.prisma.gymMembership.findUnique({
      where: { userId_gymId: { userId, gymId } },
      select: {
        id: true,
        userId: true,
        gymId: true,
        role: true,
        status: true,
        gym: { select: { status: true } },
      },
    });

    if (!membership) {
      // A second query is necessary only to distinguish missing gym from non-member.
      const gym = await this.prisma.gym.findUnique({
        where: { id: gymId },
        select: { id: true },
      });
      if (!gym) throw new NotFoundException('Gym not found.');
      throw new ForbiddenException('You are not a member of this gym.');
    }

    if (membership.status !== GymMembershipStatus.ACTIVE) {
      throw new ForbiddenException('Gym membership is not active.');
    }
    if (membership.gym.status !== GymStatus.TRIAL && membership.gym.status !== GymStatus.ACTIVE) {
      throw new ForbiddenException('Gym is not operational.');
    }

    return Object.freeze({
      gymId: membership.gymId,
      userId: membership.userId,
      membershipId: membership.id,
      role: membership.role,
      membershipStatus: membership.status,
      gymStatus: membership.gym.status,
    });
  }

  async getCurrentGym(context: GymContext) {
    const gym = await this.prisma.gym.findUnique({
      where: { id: context.gymId },
      select: safeGymSelect,
    });
    if (!gym) throw new NotFoundException('Gym not found.');

    return {
      gym,
      membership: {
        id: context.membershipId,
        role: context.role,
        status: context.membershipStatus,
      },
    };
  }
}
