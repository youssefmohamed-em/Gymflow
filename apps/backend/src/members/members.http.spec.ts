/// <reference types="jest" />
import { ValidationPipe } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import request from 'supertest';
import { GymMembershipStatus, GymRole, GymStatus, MemberStatus, PlatformRole, UserStatus } from '../generated/prisma/client';
import type { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { MembersModule } from './members.module';

describe('Members HTTP', () => {
  const gymA = `c${'a'.repeat(24)}`;
  const gymB = `c${'b'.repeat(24)}`;
  const memberA = `c${'m'.repeat(24)}`;
  const memberB = `c${'n'.repeat(24)}`;
  const user = { id: 'staff-a', firstName: 'Staff', lastName: 'User', email: 'staff@example.com',
    phone: null, status: UserStatus.ACTIVE, platformRole: PlatformRole.USER };
  const now = new Date('2026-12-07T00:00:00Z');
  type Row = { id: string; gymId: string; userId: string | null; firstName: string; lastName: string;
    email: string | null; phone: string | null; status: MemberStatus; createdAt: Date; updatedAt: Date };
  const prisma = {
    user: { findUnique: jest.fn(), create: jest.fn(), update: jest.fn() },
    gymMembership: { findUnique: jest.fn() }, gym: { findUnique: jest.fn() },
    member: { create: jest.fn(), findUnique: jest.fn(), findMany: jest.fn(), count: jest.fn(), update: jest.fn() },
    memberBranchAccess: { create: jest.fn(), update: jest.fn(), deleteMany: jest.fn() },
    memberSubscription: { create: jest.fn(), update: jest.fn() },
    branch: { findMany: jest.fn() }, $transaction: jest.fn(),
  };
  let app: INestApplication<Server>;
  let token: string;
  let role: GymRole;
  let membershipStatus: GymMembershipStatus;
  let gymStatus: GymStatus;
  let rows: Row[];
  const profile = { firstName: ' Customer ', lastName: ' Person ', email: 'Customer@example.com', phone: ' 0123456789 ' };
  const select = (row: Row, fields?: Prisma.MemberSelect | null) => fields
    ? Object.fromEntries(Object.entries(fields).filter(([, enabled]) => enabled === true)
      .map(([field]) => [field, row[field as keyof Row]]))
    : row;
  const scoped = (where?: Prisma.MemberWhereInput): Row[] => rows.filter((row) =>
    row.gymId === where?.gymId && (!where.status || row.status === where.status));
  const auth = () => ({ Authorization: `Bearer ${token}`, 'X-Gym-Id': gymA });

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [MembersModule] })
      .overrideProvider(PrismaService).useValue(prisma)
      .overrideProvider(ConfigService).useValue({ getOrThrow: () => 'members-http-test-secret' }).compile();
    app = module.createNestApplication<INestApplication<Server>>();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();
    token = await module.get(JwtService).signAsync({ sub: user.id });
  });

  beforeEach(() => {
    jest.resetAllMocks();
    role = GymRole.OWNER;
    membershipStatus = GymMembershipStatus.ACTIVE;
    gymStatus = GymStatus.ACTIVE;
    rows = [
      { id: memberA, gymId: gymA, userId: 'shared-user', firstName: 'Alice', lastName: 'Local',
        email: 'alice@example.com', phone: null, status: MemberStatus.ACTIVE, createdAt: now, updatedAt: now },
      { id: memberB, gymId: gymB, userId: 'shared-user', firstName: 'Alice', lastName: 'Foreign',
        email: 'foreign@example.com', phone: null, status: MemberStatus.ACTIVE, createdAt: now, updatedAt: now },
    ];
    prisma.user.findUnique.mockResolvedValue(user);
    prisma.gymMembership.findUnique.mockImplementation(({ where }: Prisma.GymMembershipFindUniqueArgs) =>
      Promise.resolve(where.userId_gymId?.gymId === gymA && where.userId_gymId.userId === user.id
        ? { id: 'membership-a', userId: user.id, gymId: gymA, role, status: membershipStatus, gym: { status: gymStatus } }
        : null));
    prisma.gym.findUnique.mockImplementation(({ where }: Prisma.GymFindUniqueArgs) =>
      Promise.resolve([gymA, gymB].includes(where.id ?? '') ? { id: where.id } : null));
    prisma.member.findUnique.mockImplementation(({ where, select: fields }: Prisma.MemberFindUniqueArgs) => {
      const row = rows.find((item) => item.id === where.id_gymId?.id && item.gymId === where.id_gymId.gymId);
      return Promise.resolve(row ? select(row, fields) : null);
    });
    prisma.member.findMany.mockImplementation(({ where, skip = 0, take = 20, select: fields }: Prisma.MemberFindManyArgs) =>
      Promise.resolve(scoped(where).slice(skip, skip + take).map((row) => select(row, fields))));
    prisma.member.count.mockImplementation(({ where }: Prisma.MemberCountArgs) => Promise.resolve(scoped(where).length));
    prisma.$transaction.mockImplementation((queries: Promise<unknown>[]) => Promise.all(queries));
    prisma.member.create.mockImplementation(({ data, select: fields }: Prisma.MemberCreateArgs) => {
      const row = { id: `c${'p'.repeat(24)}`, userId: null, email: null, phone: null,
        status: MemberStatus.ACTIVE, createdAt: now, updatedAt: now, ...data } as Row;
      rows.push(row);
      return Promise.resolve(select(row, fields));
    });
    prisma.member.update.mockImplementation(({ where, data, select: fields }: Prisma.MemberUpdateArgs) => {
      const row = rows.find((item) => item.id === where.id_gymId?.id && item.gymId === where.id_gymId.gymId);
      if (!row) throw new Error('Test must not attempt a foreign update');
      Object.assign(row, data);
      return Promise.resolve(select(row, fields));
    });
  });

  afterAll(async () => { await app?.close(); });

  it.each(['list', 'get', 'create', 'update', 'status'])('requires valid JWT before gym resolution for %s', async (operation) => {
    const send = () => {
      const server = request(app.getHttpServer());
      if (operation === 'list') return server.get('/members');
      if (operation === 'get') return server.get(`/members/${memberA}`);
      if (operation === 'create') return server.post('/members').send(profile);
      if (operation === 'update') return server.patch(`/members/${memberA}`).send({ firstName: 'Updated' });
      return server.patch(`/members/${memberA}/status`).send({ status: MemberStatus.INACTIVE });
    };
    await send().expect(401);
    await send().set('Authorization', 'Bearer invalid').expect(401);
    expect(prisma.gymMembership.findUnique).not.toHaveBeenCalled();
  });

  it('requires a verified gym header and active staff membership', async () => {
    await request(app.getHttpServer()).get('/members').set('Authorization', `Bearer ${token}`).expect(400);
    await request(app.getHttpServer()).get('/members').set(auth()).set('X-Gym-Id', 'invalid').expect(400);
    await request(app.getHttpServer()).get('/members').set(auth()).set('X-Gym-Id', gymB).expect(403);
    membershipStatus = GymMembershipStatus.SUSPENDED;
    await request(app.getHttpServer()).get('/members').set(auth()).expect(403);
    membershipStatus = GymMembershipStatus.ACTIVE;
    gymStatus = GymStatus.SUSPENDED;
    await request(app.getHttpServer()).get('/members').set(auth()).expect(403);
    expect(prisma.member.findMany).not.toHaveBeenCalled();
  });

  it.each(Object.values(GymRole))('enforces all five operation permissions for %s', async (currentRole) => {
    role = currentRole;
    const permitted = role !== GymRole.TRAINER;
    const statusRoles: GymRole[] = [GymRole.OWNER, GymRole.ADMIN, GymRole.MANAGER];
    const canChangeStatus = statusRoles.includes(role);
    await request(app.getHttpServer()).get('/members').set(auth()).expect(permitted ? 200 : 403);
    await request(app.getHttpServer()).get(`/members/${memberA}`).set(auth()).expect(permitted ? 200 : 403);
    await request(app.getHttpServer()).post('/members').set(auth()).send(profile).expect(permitted ? 201 : 403);
    await request(app.getHttpServer()).patch(`/members/${memberA}`).set(auth()).send({ firstName: 'Allowed' }).expect(permitted ? 200 : 403);
    await request(app.getHttpServer()).patch(`/members/${memberA}/status`).set(auth())
      .send({ status: MemberStatus.INACTIVE }).expect(canChangeStatus ? 200 : 403);
    expect(rows.find((row) => row.id === memberA)?.status).toBe(canChangeStatus ? MemberStatus.INACTIVE : MemberStatus.ACTIVE);
    if (!permitted) {
      expect(prisma.member.create).not.toHaveBeenCalled();
      expect(prisma.member.update).not.toHaveBeenCalled();
      expect(prisma.member.findUnique).not.toHaveBeenCalled();
    }
  });

  it('creates a normalized gym-owned profile without a User account or link', async () => {
    const response = await request(app.getHttpServer()).post('/members').set(auth()).send(profile).expect(201);
    expect(response.body).toMatchObject({ gymId: gymA, firstName: 'Customer', lastName: 'Person',
      email: 'customer@example.com', phone: '0123456789', status: MemberStatus.ACTIVE });
    expect(response.body).not.toHaveProperty('userId');
    expect(prisma.user.create).not.toHaveBeenCalled();
    expect(prisma.user.update).not.toHaveBeenCalled();
  });

  it('lists only current-gym profiles with bounded pagination and default metadata', async () => {
    const response = await request(app.getHttpServer()).get('/members').set(auth()).expect(200);
    expect(response.body).toMatchObject({ total: 1, page: 1, limit: 20, totalPages: 1 });
    const body = response.body as { items: { id: string; gymId: string }[] };
    expect(body.items).toHaveLength(1);
    expect(body.items[0]).toMatchObject({ id: memberA, gymId: gymA });
    const page = await request(app.getHttpServer()).get('/members').set(auth()).query({ page: 2, limit: 1 }).expect(200);
    expect(page.body).toMatchObject({ items: [], total: 1, page: 2, limit: 1, totalPages: 1 });
  });

  it('passes search and status filtering alongside tenant ownership', async () => {
    const response = await request(app.getHttpServer()).get('/members').set(auth())
      .query({ search: ' Alice ', status: MemberStatus.INACTIVE }).expect(200);
    expect(response.body).toMatchObject({ items: [], total: 0 });
    const [args] = (prisma.member.findMany.mock.calls as unknown as [Prisma.MemberFindManyArgs][])[0];
    expect(args.where).toMatchObject({ gymId: gymA, status: MemberStatus.INACTIVE });
    expect(args.where?.OR).toEqual(expect.arrayContaining([
        { firstName: { contains: 'Alice', mode: 'insensitive' } },
        { email: { contains: 'Alice', mode: 'insensitive' } },
      ]));
  });

  it('returns the safe gym-owned profile without shared platform identity', async () => {
    const response = await request(app.getHttpServer()).get(`/members/${memberA}`).set(auth()).expect(200);
    expect(response.body).toMatchObject({ id: memberA, firstName: 'Alice', lastName: 'Local' });
    expect(response.body).not.toHaveProperty('user');
    expect(response.body).not.toHaveProperty('userId');
    expect(response.body).not.toHaveProperty('passwordHash');
    expect(JSON.stringify(response.body)).not.toContain(user.email);
  });

  it('updates only the local profile and supports explicit null contact clearing', async () => {
    const foreign = { ...rows[1] };
    const response = await request(app.getHttpServer()).patch(`/members/${memberA}`).set(auth())
      .send({ firstName: ' Changed ', email: null, phone: null }).expect(200);
    expect(response.body).toMatchObject({ firstName: 'Changed', email: null, phone: null, lastName: 'Local' });
    expect(rows[1]).toEqual(foreign);
    expect(prisma.user.update).not.toHaveBeenCalled();
  });

  it.each(['get', 'update', 'status'])('returns identical Not Found for foreign and missing members on %s', async (operation) => {
    const foreign = { ...rows[1] };
    const send = (id: string) => {
      const server = request(app.getHttpServer());
      if (operation === 'get') return server.get(`/members/${id}`).set(auth());
      if (operation === 'update') return server.patch(`/members/${id}`).set(auth()).send({ firstName: 'Changed' });
      return server.patch(`/members/${id}/status`).set(auth()).send({ status: MemberStatus.INACTIVE });
    };
    const absent = await send(`c${'z'.repeat(24)}`).expect(404);
    const otherGym = await send(memberB).expect(404);
    expect(otherGym.body).toEqual(absent.body);
    expect(rows[1]).toEqual(foreign);
    expect(prisma.member.update).not.toHaveBeenCalled();
  });

  it('changes status and treats repeated status requests as idempotent', async () => {
    await request(app.getHttpServer()).patch(`/members/${memberA}/status`).set(auth())
      .send({ status: MemberStatus.INACTIVE }).expect(200);
    const response = await request(app.getHttpServer()).patch(`/members/${memberA}/status`).set(auth())
      .send({ status: MemberStatus.INACTIVE }).expect(200);
    expect((response.body as { status: MemberStatus }).status).toBe(MemberStatus.INACTIVE);
    expect(prisma.member.update).toHaveBeenCalledTimes(1);
  });

  it.each([
    {}, { firstName: null, lastName: 'Name' }, { firstName: ' ', lastName: 'Name' },
    { firstName: 1, lastName: 'Name' }, { firstName: 'Name', lastName: 'x'.repeat(51) },
    { ...profile, email: 'invalid' }, { ...profile, phone: ' ' }, { ...profile, phone: 123 },
  ])('rejects invalid create payload %#', async (payload) => {
    await request(app.getHttpServer()).post('/members').set(auth()).send(payload).expect(400);
    expect(prisma.member.create).not.toHaveBeenCalled();
  });

  it.each([{}, { firstName: null }, { lastName: ' ' }, { email: 'invalid' }, { phone: 123 }, { status: 'INACTIVE' }])('rejects invalid or empty profile update %#', async (payload) => {
    await request(app.getHttpServer()).patch(`/members/${memberA}`).set(auth()).send(payload).expect(400);
    expect(prisma.member.update).not.toHaveBeenCalled();
  });

  it.each([{}, { status: null }, { status: 'EXPIRED' }, { status: 1 }])('rejects invalid status payload %#', async (payload) => {
    await request(app.getHttpServer()).patch(`/members/${memberA}/status`).set(auth()).send(payload).expect(400);
    expect(prisma.member.update).not.toHaveBeenCalled();
  });

  it.each(['not-a-cuid', '123', 'cshort'])('rejects malformed member ID %s', async (id) => {
    await request(app.getHttpServer()).get(`/members/${id}`).set(auth()).expect(400);
    await request(app.getHttpServer()).patch(`/members/${id}`).set(auth()).send({ firstName: 'Name' }).expect(400);
    await request(app.getHttpServer()).patch(`/members/${id}/status`).set(auth()).send({ status: 'INACTIVE' }).expect(400);
    expect(prisma.member.findUnique).not.toHaveBeenCalled();
  });

  it.each([
    { page: '0' }, { page: '-1' }, { page: '1.5' }, { page: 'true' }, { page: '1000001' },
    { limit: '0' }, { limit: '101' }, { limit: 'NaN' }, { status: 'EXPIRED' },
    { search: 'x'.repeat(101) }, { gymId: gymB }, { role: 'OWNER' },
  ])('rejects invalid or unrecognized list query %#', async (query) => {
    await request(app.getHttpServer()).get('/members').set(auth()).query(query).expect(400);
    expect(prisma.member.findMany).not.toHaveBeenCalled();
  });

  it.each([{ gymId: gymB }, { userId: 'shared-user' }, { user: { connect: { id: 'shared-user' } } }])('rejects ownership and identity injection %#', async (injected) => {
    await request(app.getHttpServer()).post('/members').set(auth()).send({ ...profile, ...injected }).expect(400);
    await request(app.getHttpServer()).patch(`/members/${memberA}`).set(auth()).send({ firstName: 'Name', ...injected }).expect(400);
    expect(prisma.member.create).not.toHaveBeenCalled();
    expect(prisma.member.update).not.toHaveBeenCalled();
  });

  it.each([
    { branchIds: [`c${'r'.repeat(24)}`] },
    { branchIds: [`c${'r'.repeat(24)}`, `c${'s'.repeat(24)}`] },
    { branchIds: [`c${'r'.repeat(24)}`, `c${'r'.repeat(24)}`] },
    { branchIds: ['foreign-gym-branch'] }, { subscriptions: { create: {} } },
  ])('rejects direct branch/subscription writes regardless of assignment shape %#', async (injected) => {
    await request(app.getHttpServer()).post('/members').set(auth()).send({ ...profile, ...injected }).expect(400);
    await request(app.getHttpServer()).patch(`/members/${memberA}`).set(auth()).send(injected).expect(400);
    expect(prisma.member.create).not.toHaveBeenCalled();
    expect(prisma.member.update).not.toHaveBeenCalled();
    expect(prisma.branch.findMany).not.toHaveBeenCalled();
    expect(prisma.memberSubscription.create).not.toHaveBeenCalled();
    expect(prisma.memberSubscription.update).not.toHaveBeenCalled();
    expect(prisma.memberBranchAccess.create).not.toHaveBeenCalled();
    expect(prisma.memberBranchAccess.update).not.toHaveBeenCalled();
    expect(prisma.memberBranchAccess.deleteMany).not.toHaveBeenCalled();
  });
});
