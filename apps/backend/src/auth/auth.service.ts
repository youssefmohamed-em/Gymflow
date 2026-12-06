
import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { SUPER_ADMIN_EMAIL } from './constants/auth.constants';
import {
  GymMembershipStatus,
  GymRole,
  Prisma,
  UserStatus,
} from '../generated/prisma/client';

import { PrismaService } from '../prisma/prisma.service';

import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  private readonly bcryptSaltRounds = 12;
  private readonly bcryptMaxBytes = 72;

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // =========================
  // Register
  // =========================

  async register(dto: RegisterDto) {
    // 1. Normalize input
    const email = dto.email.trim().toLowerCase();
    const firstName = dto.firstName.trim();
    const lastName = dto.lastName.trim();
    const gymName = dto.gymName.trim();
    const gymSlug = dto.gymSlug.trim().toLowerCase();

    // 2. Validate input
    if (!firstName || !lastName || !gymName || !gymSlug) {
      throw new BadRequestException(
        'Required fields cannot be empty.',
      );

    }
    if(email ===SUPER_ADMIN_EMAIL){
      throw new ConflictException("this email is reversed.")
    }

    this.validatePasswordBytes(dto.password);

    // 3. Find existing records
    const [existingUser, existingGym] = await Promise.all([
      this.prisma.user.findUnique({
        where: { email },
        select: { id: true },
      }),

      this.prisma.gym.findUnique({
        where: { slug: gymSlug },
        select: { id: true },
      }),
    ]);

    // 4. Validate uniqueness
    if (existingUser) {
      throw new ConflictException('Email is already registered.');
    }

    if (existingGym) {
      throw new ConflictException('Gym slug is already taken.');
    }

    // 5. Execute
    const passwordHash = await bcrypt.hash(
      dto.password,
      this.bcryptSaltRounds,
    );

    try {
      const result = await this.prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            firstName,
            lastName,
            email,
            passwordHash,
            phone: dto.phone?.trim() || null,
          },
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
            status: true,
            platformRole: true,
            createdAt: true,
          },
        });

        const gym = await tx.gym.create({
          data: {
            name: gymName,
            slug: gymSlug,
          },
          select: {
            id: true,
            name: true,
            slug: true,
            status: true,
          },
        });

        await tx.gymMembership.create({
          data: {
            userId: user.id,
            gymId: gym.id,
            role: GymRole.OWNER,
            status: GymMembershipStatus.ACTIVE,
            joinedAt: new Date(),
          },
        });

        return { user, gym };
      });

      // 6. Return
      const accessToken = await this.generateAccessToken(
        result.user.id,
        result.user.platformRole,
      );

      return {
        message: 'Account registered successfully.',
        accessToken,
        tokenType: 'Bearer',
        expiresIn: '15m',
        user: result.user,
        gym: result.gym,
      };
    } catch (error) {
      // Handle unique constraint race conditions
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Email or gym slug is already registered.',
        );
      }

      throw error;
    }
  }

  // =========================
  // Login
  // =========================

  async login(dto: LoginDto) {
    // 1. Normalize input
    const email = dto.email.trim().toLowerCase();

    this.validatePasswordBytes(dto.password);

    // 2. Find user
    const user = await this.prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        passwordHash: true,
        status: true,
        platformRole: true,
      },
    });

    // 3. Validate user credentials
    if (!user) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedException('Account is not active.');
    }

    const isPasswordValid = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    // 4. Execute
    const accessToken = await this.generateAccessToken(
      user.id,
      user.platformRole,
    );

    // 5. Return safe response
    const safeUser = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phone: user.phone,
      status: user.status,
      platformRole: user.platformRole,
    };

    return {
      message: 'Login successful.',
      accessToken,
      tokenType: 'Bearer',
      expiresIn: '15m',
      user: safeUser,
    };
  }

  // =========================
  // JWT
  // =========================

  private async generateAccessToken(
    userId: string,
    platformRole: string,
  ): Promise<string> {
    return this.jwtService.signAsync({
      sub: userId,
      userId,
      platformRole,
    });
  }

  // =========================
  // Password Validation
  // =========================

  private  validatePasswordBytes(password: string): void {
    const passwordBytes = Buffer.byteLength(password, 'utf8');

    if (passwordBytes > this.bcryptMaxBytes) {
      throw new BadRequestException(
        'Password cannot exceed 72 bytes.',
      );
    }
  }
}
