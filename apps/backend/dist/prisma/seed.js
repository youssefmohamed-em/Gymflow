"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const pg_1 = require("pg");
const adapter_pg_1 = require("@prisma/adapter-pg");
const bcrypt = __importStar(require("bcrypt"));
const client_1 = require("../src/generated/prisma/client");
const auth_constants_1 = require("../src/auth/constants/auth.constants");
const BCRYPT_SALT_ROUNDS = 12;
async function main() {
    const password = process.env.SUPER_ADMIN_PASSWORD;
    if (!password) {
        throw new Error('SUPER_ADMIN_PASSWORD environment variable is required.');
    }
    const passwordBytes = Buffer.byteLength(password, 'utf8');
    if (passwordBytes > 72) {
        throw new Error('Super Admin password cannot exceed 72 bytes.');
    }
    const existingAdmin = await prisma.user.findUnique({
        where: { email: auth_constants_1.SUPER_ADMIN_EMAIL },
        select: {
            id: true,
            platformRole: true,
        },
    });
    if (existingAdmin) {
        if (existingAdmin.platformRole !== client_1.PlatformRole.SUPER_ADMIN) {
            throw new Error(`The email ${auth_constants_1.SUPER_ADMIN_EMAIL} already belongs to a non-admin user. ` +
                'Resolve this account manually before running the seed.');
        }
        console.log('Super Admin already exists.');
        return;
    }
    const passwordHash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
    const admin = await prisma.user.create({
        data: {
            firstName: 'GymFlow',
            lastName: 'Admin',
            email: auth_constants_1.SUPER_ADMIN_EMAIL,
            passwordHash,
            status: client_1.UserStatus.ACTIVE,
            platformRole: client_1.PlatformRole.SUPER_ADMIN,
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
const pool = new pg_1.Pool({
    connectionString: process.env.DATABASE_URL,
});
const adapter = new adapter_pg_1.PrismaPg(pool);
const prisma = new client_1.PrismaClient({ adapter });
main()
    .catch((error) => {
    console.error('Super Admin seed failed:', error);
    process.exitCode = 1;
})
    .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
});
//# sourceMappingURL=seed.js.map