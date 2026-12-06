/// <reference types="jest" />

import { UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';
import { PrismaService } from '../../prisma/prisma.service';
import { PlatformRole, UserStatus } from '../../generated/prisma/client';

describe('JwtStrategy', () => {
  let strategy: JwtStrategy;

  const mockPrisma = {
    user: {
      findUnique: jest.fn(),
    },
  };

  const mockConfigService = {
    getOrThrow: jest.fn().mockReturnValue('test-secret'),
  };

  beforeEach(() => {
    jest.resetAllMocks();
    mockConfigService.getOrThrow.mockReturnValue('test-secret');

    strategy = new JwtStrategy(
      mockPrisma as unknown as PrismaService,
      mockConfigService as unknown as ConfigService,
    );
  });

  const activeUser = {
    id: 'user-123',
    firstName: 'GymFlow',
    lastName: 'Admin',
    email: 'superadmin@gymflow.com',
    phone: null,
    status: UserStatus.ACTIVE,
    platformRole: PlatformRole.SUPER_ADMIN,
  };

  it('should read the access token secret from configuration', () => {
    expect(mockConfigService.getOrThrow).toHaveBeenCalledWith(
      'JWT_ACCESS_SECRET',
    );
  });

  describe('validate', () => {
    it('should return authenticated user', async () => {
      mockPrisma.user.findUnique.mockResolvedValue(activeUser);

      const result = await strategy.validate({ sub: 'user-123' });

      expect(result).toEqual(activeUser);
      expect(mockPrisma.user.findUnique).toHaveBeenCalledWith({
        where: { id: 'user-123' },
        select: {
          id: true,
          firstName: true,
          lastName: true,
          email: true,
          phone: true,
          status: true,
          platformRole: true,
        },
      });
    });

    it('should reject missing user ID in payload', async () => {
      await expect(
        strategy.validate({ sub: '' }),
      ).rejects.toThrow(UnauthorizedException);

      expect(mockPrisma.user.findUnique).not.toHaveBeenCalled();
    });

    it('should reject non-existing user', async () => {
      mockPrisma.user.findUnique.mockResolvedValue(null);

      await expect(
        strategy.validate({ sub: 'unknown-user' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should reject inactive user', async () => {
      mockPrisma.user.findUnique.mockResolvedValue({
        ...activeUser,
        status: UserStatus.INACTIVE,
      });

      await expect(
        strategy.validate({ sub: 'user-123' }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
