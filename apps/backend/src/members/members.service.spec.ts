/// <reference types="jest" />
import { BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { GymMembershipStatus, GymRole, GymStatus, MemberStatus, Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { GymContext } from '../gyms/types/gym-context.interface';
import { ListMembersDto } from './dto/list-members.dto';
import { MembersService } from './members.service';

describe('MembersService', () => {
  const context: GymContext = {
    gymId: 'gym-a', userId: 'staff-a', membershipId: 'staff-membership-a',
    role: GymRole.OWNER, membershipStatus: GymMembershipStatus.ACTIVE, gymStatus: GymStatus.ACTIVE,
  };
  const timestamp = new Date('2026-12-01T00:00:00Z');
  const member = {
    id: 'member-a', gymId: context.gymId, firstName: 'Alex', lastName: 'Test',
    email: 'alex@example.com', phone: null, status: MemberStatus.ACTIVE,
    createdAt: timestamp, updatedAt: timestamp,
  };
  const prisma = {
    member: { create: jest.fn(), findUnique: jest.fn(), findMany: jest.fn(), count: jest.fn(), update: jest.fn() },
    user: { create: jest.fn(), update: jest.fn() },
    memberSubscription: { create: jest.fn(), update: jest.fn() },
    memberBranchAccess: { create: jest.fn(), update: jest.fn(), deleteMany: jest.fn() },
    $transaction: jest.fn(),
  };
  const service = new MembersService(prisma as unknown as PrismaService);

  beforeEach(() => {
    jest.resetAllMocks();
    prisma.member.findUnique.mockImplementation(({ where }: Prisma.MemberFindUniqueArgs) =>
      Promise.resolve(where.id_gymId?.id === member.id && where.id_gymId.gymId === member.gymId ? { ...member } : null));
    prisma.member.create.mockImplementation(({ data }: Prisma.MemberCreateArgs) =>
      Promise.resolve({ ...member, ...data }));
    prisma.member.update.mockImplementation(({ data }: Prisma.MemberUpdateArgs) =>
      Promise.resolve({ ...member, ...data }));
    prisma.$transaction.mockImplementation((queries: Promise<unknown>[]) => Promise.all(queries));
  });

  afterEach(() => {
    expect(prisma.user.create).not.toHaveBeenCalled();
    expect(prisma.user.update).not.toHaveBeenCalled();
    expect(prisma.memberSubscription.create).not.toHaveBeenCalled();
    expect(prisma.memberSubscription.update).not.toHaveBeenCalled();
    expect(prisma.memberBranchAccess.create).not.toHaveBeenCalled();
    expect(prisma.memberBranchAccess.update).not.toHaveBeenCalled();
    expect(prisma.memberBranchAccess.deleteMany).not.toHaveBeenCalled();
  });

  it('creates a gym-owned profile without an account or subscription', async () => {
    const result = await service.create(context, {
      firstName: ' Alex ', lastName: ' Test ', email: 'Alex@Example.com', phone: ' 123 ',
    });
    expect(result).toMatchObject({ gymId: context.gymId, firstName: 'Alex', lastName: 'Test',
      email: 'alex@example.com', phone: '123', status: MemberStatus.ACTIVE });
    expect(prisma.member.create).toHaveBeenCalledWith(expect.objectContaining({
      data: { gymId: context.gymId, firstName: 'Alex', lastName: 'Test', email: 'alex@example.com', phone: '123' },
    }));
  });

  it('does not invent uniqueness for customer contact details', async () => {
    const dto = { firstName: 'Alex', lastName: 'Test', email: 'shared@example.com' };
    await expect(service.create(context, dto)).resolves.toMatchObject({ email: dto.email });
    await expect(service.create(context, dto)).resolves.toMatchObject({ email: dto.email });
  });

  it('returns safe detail scoped to the verified gym', async () => {
    expect(await service.get(context, member.id)).toEqual(member);
    expect(prisma.member.findUnique).toHaveBeenCalledWith(expect.objectContaining({
      where: { id_gymId: { id: member.id, gymId: context.gymId } },
    }));
    const [args] = (prisma.member.findUnique.mock.calls as unknown as [Prisma.MemberFindUniqueArgs][])[0];
    expect(args.select).not.toHaveProperty('user');
    expect(args.select).not.toHaveProperty('userId');
    expect(args.select).not.toHaveProperty('subscriptions');
  });

  it.each(['get', 'update', 'status'])('returns the same 404 for absent or foreign members in %s', async (operation) => {
    for (const foreignContext of [context, { ...context, gymId: 'gym-b' }]) {
      const id = foreignContext === context ? 'missing' : member.id;
      const result = operation === 'get' ? service.get(foreignContext, id)
        : operation === 'update' ? service.update(foreignContext, id, { firstName: 'Changed' })
        : service.changeStatus(foreignContext, id, { status: MemberStatus.INACTIVE });
      await expect(result).rejects.toThrow(new NotFoundException('Member not found.'));
    }
    expect(prisma.member.update).not.toHaveBeenCalled();
  });

  it('updates only member-owned fields after finding the scoped member', async () => {
    expect(await service.update(context, member.id, { firstName: ' New ', email: null })).toMatchObject({
      firstName: 'New', email: null, lastName: member.lastName, status: member.status,
    });
    expect(prisma.member.update).toHaveBeenCalledWith(expect.objectContaining({
      where: { id_gymId: { id: member.id, gymId: context.gymId } },
      data: { firstName: 'New', email: null },
    }));
  });

  it('rejects an empty profile update without writing', async () => {
    await expect(service.update(context, member.id, {})).rejects.toThrow(BadRequestException);
    expect(prisma.member.update).not.toHaveBeenCalled();
  });

  it('changes status without modifying subscriptions or branch entitlements', async () => {
    await expect(service.changeStatus(context, member.id, { status: MemberStatus.INACTIVE }))
      .resolves.toMatchObject({ status: MemberStatus.INACTIVE });
    expect(prisma.member.update).toHaveBeenCalledWith(expect.objectContaining({
      where: { id_gymId: { id: member.id, gymId: context.gymId } }, data: { status: MemberStatus.INACTIVE },
    }));
  });

  it('treats repeated status changes as idempotent', async () => {
    expect(await service.changeStatus(context, member.id, { status: MemberStatus.ACTIVE })).toEqual(member);
    expect(prisma.member.update).not.toHaveBeenCalled();
  });

  it('maps deletion between lookup and write to the same not-found response', async () => {
    prisma.member.update.mockRejectedValue(new Prisma.PrismaClientKnownRequestError('gone', {
      code: 'P2025', clientVersion: '7.10.0',
    }));
    await expect(service.update(context, member.id, { phone: null }))
      .rejects.toThrow(new NotFoundException('Member not found.'));
  });

  it('preserves unexpected database errors', async () => {
    const failure = new Error('database unavailable');
    prisma.member.update.mockRejectedValue(failure);
    await expect(service.update(context, member.id, { phone: null })).rejects.toBe(failure);
  });

  it('paginates with one tenant-scoped search/status predicate for rows and total', async () => {
    prisma.member.findMany.mockResolvedValue([member]);
    prisma.member.count.mockResolvedValue(21);
    const query = Object.assign(new ListMembersDto(), { page: 2, limit: 20, search: ' Alex ', status: MemberStatus.ACTIVE });
    expect(await service.list(context, query)).toEqual({ items: [member], total: 21, page: 2, limit: 20, totalPages: 2 });
    const [findArgs] = (prisma.member.findMany.mock.calls as unknown as [Prisma.MemberFindManyArgs][])[0];
    expect(findArgs).toMatchObject({
      where: { gymId: context.gymId, status: MemberStatus.ACTIVE,
        OR: ['firstName', 'lastName', 'email', 'phone'].map((field) => ({
          [field]: { contains: 'Alex', mode: 'insensitive' },
        })) },
      skip: 20, take: 20, orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
    });
    expect(prisma.member.count).toHaveBeenCalledWith({ where: findArgs.where });
    expect(prisma.$transaction).toHaveBeenCalledWith(expect.any(Array),
      { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead });
  });

  it('returns predictable empty pagination', async () => {
    prisma.member.findMany.mockResolvedValue([]);
    prisma.member.count.mockResolvedValue(0);
    expect(await service.list(context, new ListMembersDto()))
      .toEqual({ items: [], total: 0, page: 1, limit: 20, totalPages: 0 });
  });

  it.each(Object.values(GymRole))('enforces the approved %s role for every service entry point', async (role) => {
    const roleContext = { ...context, role };
    const operations = [
      () => service.get(roleContext, member.id),
      () => service.create(roleContext, { firstName: 'Alex', lastName: 'Test' }),
      () => service.update(roleContext, member.id, { phone: null }),
      () => service.list(roleContext, new ListMembersDto()),
    ];
    prisma.member.findMany.mockResolvedValue([]);
    prisma.member.count.mockResolvedValue(0);
    for (const operation of operations) {
      if (role === GymRole.TRAINER) await expect(operation()).rejects.toThrow(ForbiddenException);
      else await expect(operation()).resolves.toBeDefined();
    }
    const status = service.changeStatus(roleContext, member.id, { status: MemberStatus.INACTIVE });
    if (role === GymRole.TRAINER || role === GymRole.RECEPTIONIST) {
      await expect(status).rejects.toThrow(ForbiddenException);
    } else await expect(status).resolves.toMatchObject({ status: MemberStatus.INACTIVE });
    if (role === GymRole.TRAINER) {
      expect(prisma.member.findUnique).not.toHaveBeenCalled();
      expect(prisma.member.create).not.toHaveBeenCalled();
      expect(prisma.member.findMany).not.toHaveBeenCalled();
    }
  });
});
