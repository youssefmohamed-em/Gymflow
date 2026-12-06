# Backend Architecture — as implemented

## Repository structure

~~~text
GymFlow/
  apps/
    backend/
      src/
        auth/       controller, service, DTOs, JWT guard/strategy, tests
        gyms/       controller, service, GymContext guard/decorator/types, tests
        prisma/     global PrismaModule + PostgreSQL adapter service, test
        generated/  Prisma client output; generated artifacts, not a business module
        app.module.ts / main.ts
        app.controller.ts / app.service.ts  unregistered starter files
      prisma/
        schema.prisma / seed.ts
        migrations/  init + add_payment_model
      test/         separate starter e2e + config
      .agents/      Prisma development skills; not application runtime
      prisma7.config.ts / docker-compose.yaml
      package.json / package-lock.json / TS/Nest/ESLint config
    frontend/       Angular scaffold; outside primary backend discovery scope
  docs/             no domain documentation before this discovery task
  infra/            no operational files observed at inspection
~~~

المراجع التفصيلية للملفات وبصماتها في source-snapshot.json. لا workspace-level package.json أو orchestration setup رُصد في root؛ Backend وFrontend لهما manifests/lockfiles منفصلة. لا يعني وجود generated client أن DB الحالية متزامنة مع schema.

## Module graph

~~~mermaid
flowchart TD
  Bootstrap[main.ts / NestFactory] --> App[AppModule]
  App --> Config[ConfigModule global / .env]
  App --> Prisma[PrismaModule global]
  App --> Auth[AuthModule]
  App --> Gyms[GymsModule]
  Gyms --> Auth
  Auth --> Passport[PassportModule / JWT strategy]
  Auth --> JWT[JwtModule / 15m]
  Auth --> Prisma
  Prisma --> Adapter[PrismaPg]
  Adapter --> DB[(PostgreSQL)]
~~~

العلاقات من [src/app.module.ts:7](D:/GymFlow/apps/backend/src/app.module.ts:7)، [src/auth/auth.module.ts:14](D:/GymFlow/apps/backend/src/auth/auth.module.ts:14)، [src/gyms/gyms.module.ts:7](D:/GymFlow/apps/backend/src/gyms/gyms.module.ts:7). AppController/AppService starter موجودان كملفات لكن غير مسجلين في module graph؛ GET / ليس production route قائمًا. لا Branch/Member/Subscription/Payment module في هذا graph.

## المسؤوليات

Controllers تحدد routes وbindings وتفوّض إلى services. AuthService يطبق signup transaction/password/token work؛ GymsService يقرأ memberships ويحل context ثم safe gym projection. PrismaService adapter/lifecycle واحد مُصدَّر global. JwtAuthGuard wrapper لـPassport؛ JwtStrategy تعيد قراءة User؛ GymContextGuard يتحقق من header والمembership؛ CurrentGym decorator لا يمنح الصلاحية بل يستهلك context المحقق. DTOs موجودة لـregister/login فقط. [src/prisma/prisma.module.ts:4](D:/GymFlow/apps/backend/src/prisma/prisma.module.ts:4)، [src/gyms/decorators/current-gym.decorator.ts:4](D:/GymFlow/apps/backend/src/gyms/decorators/current-gym.decorator.ts:4).

## Request lifecycle الفعلي

~~~mermaid
sequenceDiagram
  participant C as Client
  participant J as JwtAuthGuard/JwtStrategy
  participant G as GymContextGuard
  participant R as Controller/CurrentGym
  participant S as GymsService
  participant D as Prisma/PostgreSQL
  C->>J: GET /gyms/current + Bearer JWT
  J->>D: User by token sub; current status/role
  D-->>J: Safe active User or failure
  J->>G: Authenticated request
  G->>G: Clear stale context; validate X-Gym-Id
  G->>S: resolveGymContext(user.id, gymId)
  S->>D: Membership + Gym status
  D-->>S: Membership or not found
  S-->>G: Frozen verified GymContext or error
  G-->>R: Verified request; decorator reads context
  R->>S: getCurrentGym(verified context)
  S->>D: Read safe Gym projection
  S-->>C: gym + membership
~~~

Guards تسبق controller parameter handling؛ على public auth routes يعمل ValidationPipe على DTO قبل دخول service. Global pipe يفعّل whitelist/forbidNonWhitelisted/transform؛ لا custom middleware/interceptor/filter مُسجل في startup. [src/main.ts:5](D:/GymFlow/apps/backend/src/main.ts:5)، [src/gyms/gyms.controller.ts:19](D:/GymFlow/apps/backend/src/gyms/gyms.controller.ts:19).

## Authentication وAuthorization

JWT من Authorization bearer، signature/expiry validation بواسطة Passport configuration، وDB lookup حسب sub في كل protected request. request.user لا يعتمد على platformRole claim. الموديل يحمل User platformRole وGymMembership role في نطاق مختلف؛ branch/operation policies غير منفذة. Token payload يحوي sub/userId/platformRole لكن sub هو مفتاح lookup المستعمل. لا refresh/logout/revocation endpoint أو issuer/audience صريح أو algorithms allowlist صريح في source config. لا يعني ذلك إثبات algorithm exploit؛ يحتاج threat model واختبار سياسة محددة. [src/auth/auth.service.ts:238](D:/GymFlow/apps/backend/src/auth/auth.service.ts:238)، [src/auth/strategies/jwt.strategy.ts:25](D:/GymFlow/apps/backend/src/auth/strategies/jwt.strategy.ts:25).

## Prisma وtransaction boundary

client مولد إلى src/generated/prisma؛ schema يختار PostgreSQL. PrismaPg يستخدم DATABASE_URL؛ OnModuleInit يصل DB وOnModuleDestroy يفصلها. main.ts لا يستدعي enableShutdownHooks صراحة، فلا ندّعي graceful OS-signal shutdown متحققًا. register ينشئ ثلاثة records في transaction ثم يوقع JWT **بعد commit**؛ فشل التوقيع قد يترك الحساب والنادي منشأين مع فشل الاستجابة، دون idempotency contract. [prisma/schema.prisma:1](D:/GymFlow/apps/backend/prisma/schema.prisma:1)، [src/prisma/prisma.service.ts:10](D:/GymFlow/apps/backend/src/prisma/prisma.service.ts:10)، [src/auth/auth.service.ts:89](D:/GymFlow/apps/backend/src/auth/auth.service.ts:89)، [src/auth/auth.service.ts:136](D:/GymFlow/apps/backend/src/auth/auth.service.ts:136).

## الأخطاء وLogging وConfiguration

services ترمي Nest BadRequest/Conflict/Unauthorized/Forbidden/NotFound؛ register يترجم P2002 إلى 409 ويعيد رمي الباقي. CurrentGym missing context هو programmer-contract error بـ500. لا custom error envelope أو structured logger/audit trail أو tracing أو request correlation في source. لا تُعتبر استجابة خطأ JSON معينة مقاسة runtime. ConfigModule يقرأ .env دون central validation schema؛ JWT_ACCESS_SECRET مطلوب عبر getOrThrow، وDATABASE_URL check في constructor. تفاصيل env في [configuration](configuration-infrastructure.md).

## قرار معماري قائم مقابل توصية

القائم: Nest modular monolith، shared-schema tenant relationships، JWT + DB active-user check، request-scoped GymContext. لا service microservices أو queues أو Redis أو multi-database أو ORM global tenant filter مثبت. التوصية المستقبلية: encapsulate branch/RBAC policy، transactions للـwrites متعددة الكيانات، audit trail وreal DB tests؛ هذه ليست أنظمة مضافة فعليًا.
