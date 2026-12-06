
import 'dotenv/config';

import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';

import {
  PlatformRole,
  UserStatus,
  PrismaClient,
} from '../src/generated/prisma/client';

import { SUPER_ADMIN_EMAIL } from '../src/auth/constants/auth.constants';

const BCRYPT_SALT_ROUNDS = 12;

async function main() {
  const password = process.env.SUPER_ADMIN_PASSWORD;

  if (!password) {
    throw new Error(
      'SUPER_ADMIN_PASSWORD environment variable is required.',
    );
  }

  const passwordBytes = Buffer.byteLength(password, 'utf8');

  if (passwordBytes > 72) {
    throw new Error('Super Admin password cannot exceed 72 bytes.');
  }

  const existingAdmin = await prisma.user.findUnique({
    where: { email: SUPER_ADMIN_EMAIL },
    select: {
      id: true,
      platformRole: true,
    },
  });

  // Idempotency + security:
  // Never promote an existing regular user automatically.
  if (existingAdmin) {
    if (existingAdmin.platformRole !== PlatformRole.SUPER_ADMIN) {
      throw new Error(
        `The email ${SUPER_ADMIN_EMAIL} already belongs to a non-admin user. ` +
        'Resolve this account manually before running the seed.',
      );
    }

    console.log('Super Admin already exists.');
    return;
  }

  const passwordHash = await bcrypt.hash(
    password,
    BCRYPT_SALT_ROUNDS,
  );

  const admin = await prisma.user.create({
    data: {
      firstName: 'GymFlow',
      lastName: 'Admin',
      email: SUPER_ADMIN_EMAIL,
      passwordHash,
      status: UserStatus.ACTIVE,
      platformRole: PlatformRole.SUPER_ADMIN,
    },
    select: {
      id: true,
      email: true,
      platformRole: true,
      status: true,
    },
  });

  console.log('Super Admin created successfully:', admin);
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

main()
  .catch((error) => {
    console.error('Super Admin seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
