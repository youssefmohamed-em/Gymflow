import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { BadRequestException, ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { GymMembershipStatus, GymRole, PlatformRole, Prisma, UserStatus } from '../generated/prisma/client';
import { SUPER_ADMIN_EMAIL } from './constants/auth.constants';

describe('AuthService', () => {
  let service: AuthService;
  const prisma = { user: { findUnique: jest.fn() }, gym: { findUnique: jest.fn() }, $transaction: jest.fn() };
  const jwt = { signAsync: jest.fn() };
  const dto = { firstName: ' Test ', lastName: ' Owner ', email: ' OWNER@example.com ',
    password: 'password123', gymName: ' Gym ', gymSlug: ' gym ', phone: ' 123 ' };
  const user = { id: 'user-1', firstName: 'Test', lastName: 'Owner', email: 'owner@example.com',
    phone: '123', status: UserStatus.ACTIVE, platformRole: PlatformRole.USER };
  const gym = { id: 'gym-1', name: 'Gym', slug: 'gym', status: 'TRIAL' };

  beforeEach(async () => {
    jest.resetAllMocks();
    jwt.signAsync.mockResolvedValue('access-token');
    const module: TestingModule = await Test.createTestingModule({
      providers: [AuthService, { provide: PrismaService, useValue: prisma }, { provide: JwtService, useValue: jwt }],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('registers normalized user and gym with an active owner transactionally', async () => {
    const tx = { user: { create: jest.fn<Promise<typeof user>, [Prisma.UserCreateArgs]>().mockResolvedValue(user) }, gym: { create: jest.fn().mockResolvedValue(gym) },
      gymMembership: { create: jest.fn().mockResolvedValue({}) } };
    prisma.$transaction.mockImplementation(async (callback: (client: typeof tx) => Promise<unknown>) => callback(tx));
    const result = await service.register(dto);
    const call = tx.user.create.mock.calls[0][0];
    expect(await bcrypt.compare(dto.password, call.data.passwordHash)).toBe(true);
    expect(bcrypt.getRounds(call.data.passwordHash)).toBe(12);
    expect(call.data).toMatchObject({
      email: 'owner@example.com', firstName: 'Test', lastName: 'Owner', phone: '123',
    });
    expect(tx.gym.create).toHaveBeenCalledWith(expect.objectContaining({ data: { name: 'Gym', slug: 'gym' } }));
    expect(tx.gymMembership.create).toHaveBeenCalledWith({ data: { userId: user.id, gymId: gym.id,
      role: GymRole.OWNER, status: GymMembershipStatus.ACTIVE, joinedAt: expect.any(Date) as Date } });
    expect(jwt.signAsync).toHaveBeenCalledWith({ sub: user.id, userId: user.id, platformRole: user.platformRole });
    expect(result).toMatchObject({ user, gym, accessToken: 'access-token', tokenType: 'Bearer', expiresIn: '15m' });
    expect(result.user).not.toHaveProperty('passwordHash');
  });

  it.each(['email', 'slug'])('rejects duplicate %s', async (field) => {
    (field === 'email' ? prisma.user.findUnique : prisma.gym.findUnique).mockResolvedValue({ id: 'existing' });
    await expect(service.register(dto)).rejects.toThrow(ConflictException);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('maps uniqueness races to conflict', async () => {
    prisma.$transaction.mockRejectedValue(new Prisma.PrismaClientKnownRequestError('duplicate', { code: 'P2002', clientVersion: '7.10.0' }));
    await expect(service.register(dto)).rejects.toThrow(ConflictException);
  });

  it('rejects the reserved admin email', async () => {
    await expect(service.register({ ...dto, email: SUPER_ADMIN_EMAIL })).rejects.toThrow(ConflictException);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('rejects blank names after trimming', async () => {
    await expect(service.register({ ...dto, firstName: ' ' })).rejects.toThrow(BadRequestException);
  });

  it('rejects passwords over 72 UTF-8 bytes for register and login', async () => {
    const password = 'ع'.repeat(37);
    await expect(service.register({ ...dto, password })).rejects.toThrow(BadRequestException);
    await expect(service.login({ email: dto.email, password })).rejects.toThrow(BadRequestException);
    expect(prisma.user.findUnique).not.toHaveBeenCalled();
  });

  it('logs in with normalized email and excludes password hashes', async () => {
    prisma.user.findUnique.mockResolvedValue({ ...user, passwordHash: await bcrypt.hash(dto.password, 4) });
    const result = await service.login(dto);
    expect(prisma.user.findUnique).toHaveBeenCalledWith(expect.objectContaining({ where: { email: user.email } }));
    expect(result).toMatchObject({ user, accessToken: 'access-token', tokenType: 'Bearer', expiresIn: '15m' });
    expect(result.user).not.toHaveProperty('passwordHash');
    expect(jwt.signAsync).toHaveBeenCalledWith({ sub: user.id, userId: user.id, platformRole: user.platformRole });
  });

  it.each(['missing', 'inactive', 'wrong password'])('rejects login: %s', async (scenario) => {
    prisma.user.findUnique.mockResolvedValue(scenario === 'missing' ? null : { ...user,
      status: scenario === 'inactive' ? UserStatus.INACTIVE : UserStatus.ACTIVE,
      passwordHash: await bcrypt.hash('different-password', 4) });
    await expect(service.login(dto)).rejects.toThrow(UnauthorizedException);
    expect(jwt.signAsync).not.toHaveBeenCalled();
  });
});
