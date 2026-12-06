/// <reference types="jest" />
import type { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import type { Server } from 'node:http';
import request from 'supertest';
import { GymMembershipStatus, GymRole, GymStatus, PlatformRole, UserStatus } from '../generated/prisma/client';
import type { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { GymsModule } from './gyms.module';

describe('Gym context HTTP security', () => {
  const gymA = { id: `c${'a'.repeat(24)}`, name: 'Gym A', slug: 'gym-a', status: GymStatus.ACTIVE };
  const gymB = { id: `c${'b'.repeat(24)}`, name: 'Gym B', slug: 'gym-b', status: GymStatus.ACTIVE };
  const gymC = { id: `c${'d'.repeat(24)}`, name: 'Gym C', slug: 'gym-c', status: GymStatus.TRIAL };
  const user = { id: 'user-a', firstName: 'Test', lastName: 'User', email: 'a@example.com',
    phone: null, status: UserStatus.ACTIVE, platformRole: PlatformRole.USER };
  const prisma = { user: { findUnique: jest.fn() },
    gymMembership: { findUnique: jest.fn(), findMany: jest.fn() }, gym: { findUnique: jest.fn() } };
  let app: INestApplication<Server>;
  let jwt: JwtService;
  let token: string;
  let membershipStatus: GymMembershipStatus;
  let gymStatus: GymStatus;

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [GymsModule] })
      .overrideProvider(PrismaService).useValue(prisma)
      .overrideProvider(ConfigService).useValue({ getOrThrow: () => 'gym-context-test-secret' }).compile();
    app = module.createNestApplication<INestApplication<Server>>();
    await app.init();
    jwt = module.get(JwtService);
    token = await jwt.signAsync({ sub: user.id });
  });
  beforeEach(() => {
    jest.resetAllMocks();
    membershipStatus = GymMembershipStatus.ACTIVE;
    gymStatus = GymStatus.ACTIVE;
    prisma.user.findUnique.mockResolvedValue(user);
    prisma.gymMembership.findUnique.mockImplementation(({ where }: Prisma.GymMembershipFindUniqueArgs) => {
      const key = where.userId_gymId;
      // Gym B has an active membership belonging exclusively to another user.
      const rows = [
        { id: 'membership-a', userId: user.id, gymId: gymA.id, role: GymRole.OWNER,
          status: membershipStatus, gym: { status: gymStatus } },
        { id: 'membership-b', userId: 'user-b', gymId: gymB.id, role: GymRole.ADMIN,
          status: GymMembershipStatus.ACTIVE, gym: { status: gymB.status } },
        { id: 'membership-c', userId: user.id, gymId: gymC.id, role: GymRole.MANAGER,
          status: GymMembershipStatus.ACTIVE, gym: { status: gymC.status } },
      ];
      return Promise.resolve(rows.find((row) => row.userId === key?.userId && row.gymId === key.gymId) ?? null);
    });
    prisma.gym.findUnique.mockImplementation(({ where }: Prisma.GymFindUniqueArgs) =>
      Promise.resolve([gymA, gymB, gymC].find((gym) => gym.id === where.id) ?? null));
    prisma.gymMembership.findMany.mockImplementation(({ where }: Prisma.GymMembershipFindManyArgs) => Promise.resolve(
      where?.userId === user.id ? [{ id: 'membership-a', role: GymRole.OWNER, status: membershipStatus, gym: gymA }] : [],
    ));
  });
  afterAll(async () => { await app?.close(); });

  it.each(['/gyms/mine', '/gyms/current'])('requires JWT for %s before gym validation', async (path) => {
    await request(app.getHttpServer()).get(path).expect(401);
    await request(app.getHttpServer()).get(path).set('Authorization', 'Bearer invalid').expect(401);
    expect(prisma.gymMembership.findUnique).not.toHaveBeenCalled();
    expect(prisma.gymMembership.findMany).not.toHaveBeenCalled();
  });
  it('lists memberships without a header and ignores caller-supplied identity', async () => {
    membershipStatus = GymMembershipStatus.INVITED;
    const response = await request(app.getHttpServer()).get('/gyms/mine').query({ userId: 'user-b' })
      .set('Authorization', `Bearer ${token}`).expect(200);
    expect(response.body).toEqual([{ gym: gymA,
      membership: { id: 'membership-a', role: GymRole.OWNER, status: GymMembershipStatus.INVITED } }]);
    expect(prisma.gymMembership.findMany).toHaveBeenCalledWith(expect.objectContaining({ where: { userId: user.id } }));
  });
  it('returns current safe gym and membership through CurrentGym', async () => {
    const response = await request(app.getHttpServer()).get('/gyms/current')
      .set('Authorization', `Bearer ${token}`).set('X-Gym-Id', gymA.id).expect(200);
    expect(response.body).toEqual({ gym: gymA,
      membership: { id: 'membership-a', role: GymRole.OWNER, status: GymMembershipStatus.ACTIVE } });
    expect(JSON.stringify(response.body)).not.toContain('passwordHash');
    expect(JSON.stringify(response.body)).not.toContain(user.email);
  });
  it('switches between permitted gyms without a new JWT', async () => {
    for (const gym of [gymA, gymC]) {
      const response = await request(app.getHttpServer()).get('/gyms/current')
        .set('Authorization', `Bearer ${token}`).set('X-Gym-Id', gym.id).expect(200);
      expect(response.body).toMatchObject({ gym });
    }
  });
  it('changing the header cannot grant access to another user gym, even with forged query/body identity', async () => {
    await request(app.getHttpServer()).get('/gyms/current').set('Authorization', `Bearer ${token}`)
      .set('X-Gym-Id', gymA.id).expect(200);
    await request(app.getHttpServer()).get('/gyms/current').query({ userId: 'user-b', gymId: gymA.id })
      .send({ userId: 'user-b', gymId: gymA.id })
      .set('Authorization', `Bearer ${token}`).set('X-Gym-Id', gymB.id).expect(403);
    expect(prisma.gymMembership.findUnique).toHaveBeenLastCalledWith(expect.objectContaining({
      where: { userId_gymId: { userId: user.id, gymId: gymB.id } },
    }));
  });
  it('does not bypass membership for SUPER_ADMIN', async () => {
    prisma.user.findUnique.mockResolvedValue({ ...user, platformRole: PlatformRole.SUPER_ADMIN });
    await request(app.getHttpServer()).get('/gyms/current')
      .set('Authorization', `Bearer ${token}`).set('X-Gym-Id', gymB.id).expect(403);
  });
  it('requires the header even when a query gymId is supplied', async () => {
    await request(app.getHttpServer()).get('/gyms/current').query({ gymId: gymA.id })
      .set('Authorization', `Bearer ${token}`).expect(400);
  });
  it('rejects malformed IDs without querying memberships', async () => {
    await request(app.getHttpServer()).get('/gyms/current')
      .set('Authorization', `Bearer ${token}`).set('X-Gym-Id', 'invalid').expect(400);
    expect(prisma.gymMembership.findUnique).not.toHaveBeenCalled();
  });
  it('returns 404 for a missing gym', async () => {
    await request(app.getHttpServer()).get('/gyms/current')
      .set('Authorization', `Bearer ${token}`).set('X-Gym-Id', `c${'z'.repeat(24)}`).expect(404);
  });
  it.each([GymMembershipStatus.INVITED, GymMembershipStatus.SUSPENDED])('rejects %s memberships', async (status) => {
    membershipStatus = status;
    await request(app.getHttpServer()).get('/gyms/current')
      .set('Authorization', `Bearer ${token}`).set('X-Gym-Id', gymA.id).expect(403);
  });
  it.each([GymStatus.SUSPENDED, GymStatus.CANCELLED])('rejects %s gyms', async (status) => {
    gymStatus = status;
    await request(app.getHttpServer()).get('/gyms/current')
      .set('Authorization', `Bearer ${token}`).set('X-Gym-Id', gymA.id).expect(403);
  });
});
