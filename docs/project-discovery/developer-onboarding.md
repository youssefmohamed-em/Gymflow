# Developer Onboarding

## اقرأ أولًا

[Architecture](technical-architecture.md) ثم [API](api-inventory.md) و[Database](database-reference.md) و[Permissions](roles-permissions.md). لا تعتبر README starter مصدر truth عن endpoints أو deployment. sourceRoot هو src؛ Auth/Gyms modules هما business runtime الحالي؛ .agents/skills أدوات إرشاد Prisma وليست application modules أو دليل دعم MongoDB.

## البيئة والإصدارات

راجع [configuration](configuration-infrastructure.md) لنسخ manifest/lock/runtime. لم تُنفذ خطوات setup التالية في مهمة الاكتشاف. أي installation/generation/DB write أو test setup يحتاج بيئة مصرحًا بها؛ لا تستخدم env محليًا غير معروف قد يشير إلى production. لا تشارك connection strings أو passwords.

ترتيب setup مستقبلي: تأكيد Node/project requirements والـlock، dependency installation في isolated checkout بعد الموافقة، secret-manager/env names، PostgreSQL disposable، اختيار config Prisma صراحة، client generation ثم migration state review. migrations/seed writes ليست جزءًا من هذه المهمة ولا تُشغل تلقائيًا.

## Prisma specifics

الملف الفعلي prisma7.config.ts؛ يستخدم DIRECT_URL للـCLI وDATABASE_URL للـruntime/seed. generator output src/generated/prisma، وPrismaPg هو adapter الحالي. لا تفترض أن Prisma يكتشف الاسم غير القياسي تلقائيًا؛ وثق explicit --config ./prisma7.config.ts عند أي إجراء CLI لاحق وحقق ذلك في بيئة اختبار. لا تنفذ reset/db push/migrate/seed بوصفها validation للوثائق. [prisma7.config.ts:7](D:/GymFlow/apps/backend/prisma7.config.ts:7).

## Scripts وسلوكها

| script | الفعل | ملاحظة |
|---|---|---|
| build | nest build | يكتب dist؛ compiler deleteOutDir=true؛ لم يُشغّل |
| start / start:dev | Nest start/watch | يشغّل API ويتصل DB؛ لا production targets |
| start:prod | node dist/main | يحتاج build؛ packaging/runtime لم يُختبرا |
| lint | ESLint --fix | **يعدل source**؛ لا تستخدمه في read-only audit |
| test | Jest src specs | default ليس real DB e2e؛ لا claim pass |
| test:cov | Jest --coverage | يكتب coverage؛ الأرقام غير متاحة |
| test:e2e | separate test config | starter expectation قديم وDB/config dependency |

الأدلة [package.json:8](D:/GymFlow/apps/backend/package.json:8)، [nest-cli.json:5](D:/GymFlow/apps/backend/nest-cli.json:5). test fixtures قد تختلف عن bootstrap validation؛ استخدم الاختبارات الحالية كمدخل ثم DB-backed tests بعد الموافقة.

## تمديد آمن

1. اعتمد business rule وrole/branch matrix قبل DTO/service.
2. أضف Model/API فقط عند الحاجة ولا تخلط Member مع GymMembership أو SaaS billing مع member Payment.
3. استمد userId من validated request.user، وgymId من verified context؛ لا تثق بـcaller role/userId/tenant.
4. حافظ على compound tenant constraints، وأضف operation/branch policy بعد تحديدها؛ role وجودها في context لا يساوي enforcement.
5. طبّق write invariants/transactions وresponse projections دون password/secret leakage، مع error contract مراجع.
6. اختبر no-auth، wrong-tenant، wrong-role، inactive states وreal DB constraints؛ راجع patch قبل push/deploy.

## Technical decisions vs unknowns

القائم معروف من source: Nest modular design، Prisma PostgreSQL adapter، JWT15m، shared-schema data relations، safe projections. أسباب اختيار هذه الأدوات، hosting، refresh strategy، pricing وoperational SLA غير موثقة؛ لا تنسب rationales افتراضية إلى صاحب المشروع.
