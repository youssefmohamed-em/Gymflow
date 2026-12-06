/// <reference types="jest" />
import { Controller, Get, INestApplication, Req, UseGuards, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import type { Request } from 'express';
import request from 'supertest';
import type { Server } from 'node:http';
import * as bcrypt from 'bcrypt';
import { AuthModule } from './auth.module';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { JwtStrategy } from './strategies/jwt.strategy';
import { PrismaService } from '../prisma/prisma.service';
import { PlatformRole, UserStatus } from '../generated/prisma/client';

type SafeUser = Awaited<ReturnType<JwtStrategy['validate']>>;

// Test-only endpoint: not registered in the production application.
@Controller('test-auth')
class ProtectedController {
  @Get()
  @UseGuards(JwtAuthGuard)
  current(@Req() req: Request & { user: SafeUser }): SafeUser { return req.user; }
}

describe('JWT HTTP authentication', () => {
  const secret = 'http-test-secret-only';
  const user = { id: 'user-1', firstName: 'Test', lastName: 'User', email: 'user@example.com',
    phone: null, status: UserStatus.ACTIVE, platformRole: PlatformRole.USER };
  const prisma = { user: { findUnique: jest.fn() } };
  let app: INestApplication<Server>;
  let jwt: JwtService;

  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [AuthModule], controllers: [ProtectedController] })
      .overrideProvider(PrismaService).useValue(prisma)
      .overrideProvider(ConfigService).useValue({ getOrThrow: () => secret }).compile();
    app = module.createNestApplication<INestApplication<Server>>();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }));
    await app.init();
    jwt = module.get(JwtService);
  });
  beforeEach(() => {
    jest.clearAllMocks();
    prisma.user.findUnique.mockImplementation(({ select }: { select: Record<string, boolean> }) => {
      const row: Record<string, unknown> = { ...user, passwordHash: 'must-never-be-exposed' };
      return Promise.resolve(Object.fromEntries(Object.keys(select).filter((key) => select[key]).map((key) => [key, row[key]])));
    });
  });
  afterAll(async () => { await app?.close(); });

  it.each(['missing', 'malformed', 'wrong signature', 'expired'])('returns 401 for %s token', async (scenario) => {
    let token: string | undefined;
    if (scenario === 'malformed') token = 'invalid-token';
    if (scenario === 'wrong signature') token = await jwt.signAsync({ sub: user.id }, { secret: 'wrong-secret' });
    if (scenario === 'expired') token = await jwt.signAsync({ sub: user.id }, { expiresIn: -1 });
    const req = request(app.getHttpServer()).get('/test-auth');
    if (token) req.set('Authorization', `Bearer ${token}`);
    await req.expect(401);
    expect(prisma.user.findUnique).not.toHaveBeenCalled();
  });
  it('populates request.user using safe database fields rather than token claims', async () => {
    const token = await jwt.signAsync({ sub: user.id, platformRole: 'SUPER_ADMIN', passwordHash: 'untrusted-claim' });
    const response = await request(app.getHttpServer()).get('/test-auth').set('Authorization', `Bearer ${token}`).expect(200);
    expect(response.body).toEqual(user);
    expect(response.body).not.toHaveProperty('passwordHash');
    expect(prisma.user.findUnique).toHaveBeenCalledWith({ where: { id: user.id }, select: {
      id: true, firstName: true, lastName: true, email: true, phone: true, status: true, platformRole: true,
    } });
  });
  it('accepts the access token issued by the existing login endpoint', async () => {
    const password = 'password123';
    prisma.user.findUnique.mockResolvedValueOnce({ ...user, passwordHash: await bcrypt.hash(password, 4) });
    const login = await request(app.getHttpServer()).post('/auth/login')
      .send({ email: user.email, password }).expect(200);
    const body = login.body as { accessToken: string; user: SafeUser };
    expect(body.user).toEqual(user);
    expect(body.user).not.toHaveProperty('passwordHash');
    expect(jwt.decode(body.accessToken)).toMatchObject({ sub: user.id });
    const response = await request(app.getHttpServer()).get('/test-auth')
      .set('Authorization', `Bearer ${body.accessToken}`).expect(200);
    expect(response.body).toEqual(user);
  });
  it.each(['missing subject', 'unknown user', 'inactive user'])('rejects signed tokens with %s', async (scenario) => {
    if (scenario === 'unknown user') prisma.user.findUnique.mockResolvedValue(null);
    if (scenario === 'inactive user') prisma.user.findUnique.mockResolvedValue({ ...user, status: UserStatus.INACTIVE });
    const token = await jwt.signAsync(scenario === 'missing subject' ? {} : { sub: user.id });
    await request(app.getHttpServer()).get('/test-auth').set('Authorization', `Bearer ${token}`).expect(401);
    if (scenario === 'missing subject') expect(prisma.user.findUnique).not.toHaveBeenCalled();
  });
  it('keeps register and login public and validates their DTOs', async () => {
    await request(app.getHttpServer()).post('/auth/register').send({}).expect(400);
    await request(app.getHttpServer()).post('/auth/login').send({}).expect(400);
  });
});
