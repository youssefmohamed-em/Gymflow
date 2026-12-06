# Configuration, Versions & Infrastructure

## Technology versions

manifest يحدد ranges وpackage-lock يحدد resolutions؛ هذه ليست ادعاء إصدار حي في deployment. Backend package version 0.0.1، private، UNLICENSED؛ لا business release maturity مستنتج منه. [package.json:1](D:/GymFlow/apps/backend/package.json:1)

| Package | Declared | Locked |
|---|---|---|
| @nestjs/common (runtime) | ^11.0.1 | 11.2.10 |
| @nestjs/config (runtime) | ^12.1.1 | 12.1.1 |
| @nestjs/core (runtime) | ^11.0.1 | 11.2.10 |
| @nestjs/jwt (runtime) | ^12.0.5 | 12.0.5 |
| @nestjs/passport (runtime) | ^12.0.2 | 12.0.2 |
| @nestjs/platform-express (runtime) | ^11.0.1 | 11.2.10 |
| @prisma/adapter-pg (runtime) | ^7.10.1 | 7.10.1 |
| @prisma/client (runtime) | ^7.10.0 | 7.10.0 |
| bcrypt (runtime) | ^6.0.0 | 6.0.0 |
| class-transformer (runtime) | ^0.5.1 | 0.5.1 |
| class-validator (runtime) | ^0.15.1 | 0.15.1 |
| passport (runtime) | ^0.7.0 | 0.7.0 |
| passport-jwt (runtime) | ^4.0.1 | 4.0.1 |
| pg (runtime) | ^8.23.1 | 8.23.1 |
| reflect-metadata (runtime) | ^0.2.2 | 0.2.2 |
| rxjs (runtime) | ^7.8.1 | 7.8.2 |
| @eslint/eslintrc (development) | ^3.2.0 | 3.3.7 |
| @eslint/js (development) | ^9.18.0 | 9.39.5 |
| @nestjs/cli (development) | ^11.0.0 | 11.0.24 |
| @nestjs/schematics (development) | ^11.0.0 | 11.1.0 |
| @nestjs/testing (development) | ^11.0.1 | 11.2.10 |
| @types/bcrypt (development) | ^6.0.0 | 6.0.0 |
| @types/express (development) | ^5.0.0 | 5.0.6 |
| @types/jest (development) | ^30.0.0 | 30.0.0 |
| @types/node (development) | ^24.0.0 | 24.19.2 |
| @types/passport-jwt (development) | ^4.0.1 | 4.0.1 |
| @types/supertest (development) | ^7.0.0 | 7.2.1 |
| dotenv (development) | ^18.0.10 | 18.0.10 |
| eslint (development) | ^9.18.0 | 9.39.5 |
| globals (development) | ^17.0.0 | 17.14.0 |
| jest (development) | ^30.0.0 | 30.5.2 |
| prisma (development) | ^7.10.0 | 7.10.0 |
| source-map-support (development) | ^0.5.21 | 0.5.21 |
| supertest (development) | ^7.0.0 | 7.3.2 |
| ts-jest (development) | ^29.2.5 | 29.4.15 |
| ts-loader (development) | ^9.5.2 | 9.6.2 |
| ts-node (development) | ^10.9.2 | 10.9.2 |
| tsconfig-paths (development) | ^4.2.0 | 4.2.0 |
| tsx (development) | ^4.23.15 | 4.23.15 |
| typescript (development) | ^5.7.3 | 5.9.3 |
| typescript-eslint (development) | ^8.20.0 | 8.73.0 |

Node الذي ظهر في terminal سابقًا 20.20.0؛ ليس pin للمشروع. package.json لا يحدد engines/node version. @types/node version لا يساوي Node runtime version. TS config يستخدم NodeNext module/resolution، target ES2023 وstrict flags؛ لا نستنتج ESM deployment ناجحًا دون build/runtime checks. [tsconfig.json:2](D:/GymFlow/apps/backend/tsconfig.json:2).

## Environment variable names — values withheld

| الاسم | المستهلك | السلوك |
|---|---|---|
| PORT | main.ts:14 | default3000 |
| DATABASE_URL | PrismaService:11 وseed:81 | runtime DB connection؛ service يرفض غيابه؛ لا value هنا |
| JWT_ACCESS_SECRET | AuthModule:23 وJwtStrategy:28 | required getOrThrow؛ لا central length validation |
| DIRECT_URL | prisma7.config.ts:16 | datasource لملف CLI config غير القياسي |
| SUPER_ADMIN_PASSWORD | seed.ts:19 | nonempty/max72bytes؛ hash12؛ seed write approval |
| POSTGRES_USER/POSTGRES_PASSWORD/POSTGRES_DB | docker-compose.yaml:9 | أسماء إعداد container؛ values محجوبة |

.env ملف مذكور في ConfigModule ولم يُفتح. لا central env schema أو example env names file في المصدر المفحوص. لا تفسر اسم DIRECT_URL أو .env بوصفه تصريحًا للاتصال بأي DB.

## Docker/Infrastructure

Compose يشغل postgres:17-alpine ويعرض host5433→container5432 ويستخدم persistent volume؛ credentials ثابتة بالقيم المحجوبة، ولا loopback explicit في port mapping. [docker-compose.yaml:3](D:/GymFlow/apps/backend/docker-compose.yaml:3)، [docker-compose.yaml:13](D:/GymFlow/apps/backend/docker-compose.yaml:13). image tag لا يثبت exact digest/runtime minor ولا running container. لا backend Dockerfile أو deployment/CI configuration في النطاق، وinfra root لم يحتو ملفات تشغيل في الجرد. يوجد PostgreSQL container healthcheck معرف باستخدام pg_isready، مع interval/timeout قدرهما 5s وخمس retries (docker-compose.yaml:19). لم يُختبر تشغيله. لا dedicated API health/readiness endpoint، ولا backup/restore/TLS/monitoring evidence يثبت تنفيذها.

## Existing documentation

Backend README starter Nest؛ Frontend README وAngular scaffold لا يعبران عن product PRD. root docs/ لم يحو domain documentation وقت الفحص. skills تحت .agents/skills مرجع تطوير Prisma، وبعضها يخص قواعد/منصات غير مستعملة؛ لا تعتبرها business requirements أو integrations منصبة. package scripts list في onboarding، test evidence في security-quality.

## Configuration gaps

Prisma config اسمه prisma7.config.ts وليس الاسم الافتراضي المتوقع؛ package لا يربط scripts generate/migrate/seed؛ automatic discovery NEEDS VERIFICATION. main لا يسجل CORS/security headers/health/versioning/custom logger/shutdown hooks صراحة. قد تكون بعض الضوابط خارج التطبيق لكن لا evidence لها هنا. لا تبدأ تعديلًا لتصحيح أي من هذه الملاحظات ضمن هذا العمل.
