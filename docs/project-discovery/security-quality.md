# Security & Quality

## مصدر التدقيق وحالة الإصلاحات

المرجع هو آخر تحقيق أمني أعمق في هذه المحادثة بتاريخ 6 ديسمبر 2026. الفحص الأول استعلم OSV عن 1,224 زوج package/version وأعاد 38 unique advisories. التحقيق الأعمق ركز على **29 Critical/High advisories عبر سبع حزم**، وتتبع dependency chains وreachability. لم تُجر scans أو advisory queries جديدة أثناء إعداد التوثيق.

ملفا القفل ما زالا مطابقين لبصمات الفحص السابق، كما في audit-context.json. ذلك يثبت ثبات المدخلات، ولا يعيد تأكيد قاعدة التنبيهات أو حالة deployment. لا توجد رقع أو dependency updates معتمدة أو مطبقة من تلك الجلسات.

**Resolved vulnerabilities: لا يوجد verified fix يمكن الإبلاغ عنه.** الضوابط الموجودة في الكود ليست دليلًا على إصلاح تاريخي بعينه، ونسخة إصلاح مقترحة ليست نسخة مطبقة.

| الحزمة في التحقيق السابق | النطاق والأثر المشروط | المعالجة المقترحة وحالتها |
|---|---|---|
| cross-spawn 7.0.6، في Backend وFrontend | Windows process/CLI tooling؛ لا HTTP request path مثبت | المجموعة تحتاج 7.1.1 على الأقل؛ 7.1.0 غير كافٍ للتنبيه الثالث؛ NEEDS APPROVAL |
| deepmerge-ts 7.1.5 | Prisma config؛ cyclic-object merge؛ لا application input path مثبت | 8.0.0 Major مع مراجعة Prisma pins والتوافق؛ غير مطبق |
| effect 3.20.0 | Prisma config؛ الـTemplateLiteral pattern المتأثر لم يثبت وصول مدخلات التطبيق إليه | 3.22.1 مع توافق upstream؛ غير مطبق |
| mysql2 3.15.3 | Prisma CLI؛ التطبيق يستخدم PostgreSQL/PrismaPg | 3.22.0 ومراجعة تغيير auth plugin؛ غير مطبق |
| engine.io 6.6.11 | Karma/Socket.IO قد يصبح قابلًا لاتصال الشبكة عند تشغيل test server | 6.6.13 للتنبيهين ومراجعة listener scope؛ غير مطبق |
| ws 8.21.3 | مساران عبر Engine.IO وSocket.IO Adapter؛ خطر DoS لأدوات الاختبار مشروط بالتعرض | 8.23.0 لكل النسخ؛ تحديث Engine.IO قد يترك نسخة أخرى تحت Adapter؛ غير مطبق |
| tar 7.5.23 | Angular CLI/Pacote/Node-gyp archive processing؛ لا API archive path مثبت | مجموعة High تحتاج 8.0.2، لكن Node >=22 وstream API breaking يمنعان override مباشرًا آمنًا؛ غير مطبق |

هذه نتائج تاريخية وليست توصية تحديث عمياء. راجع [تنبيه cross-spawn الثالث](https://github.com/advisories/GHSA-w3gc-668g-rf8f) و[Tar 8 breaking changes](https://github.com/isaacs/node-tar/releases/tag/v8.0.0). خلاصة التحقيق الأحدث تصحح اعتبار 7.1.0 كافيًا لكل تنبيهات cross-spawn.

## ضوابط موجودة بالكود

JWT signature/expiry وعمر 15m؛ جلب User status/role الحاليين من DB؛ bcrypt cost12 و72-byte check؛ safe response projections؛ global DTO whitelist/forbid extra properties؛ transaction وP2002 handling؛ scoped membership lookup وfrozen context؛ لا SUPER_ADMIN bypass؛ composite tenant FK definitions. الأدلة في [Architecture](technical-architecture.md) و[Permissions](roles-permissions.md) و[Database](database-reference.md). هذه ليست شهادة شاملة للأمان أو live test results.

## ملاحظات ومخاطر غير محلولة

- **Low / CWE-204:** رسالة الحساب غير النشط تظهر قبل مقارنة كلمة المرور؛ unknown/wrong password يحصلان على رسالة عامة. ما زال المسار ظاهرًا في [src/auth/auth.service.ts:195](D:/GymFlow/apps/backend/src/auth/auth.service.ts:195). لم يُختبر بطلب حي ولم تُطبق رقعة.
- **Medium development configuration risk / CWE-798:** Compose يحتوي credential ثابتًا وينشر 5433:5432 دون loopback explicit. القيمة محجوبة؛ لا public exposure أو production use مثبت. [docker-compose.yaml:10](D:/GymFlow/apps/backend/docker-compose.yaml:10)، [docker-compose.yaml:14](D:/GymFlow/apps/backend/docker-compose.yaml:14).
- لا app-level throttling أو security-header middleware أو refresh/logout/revocation endpoints في المسارات المسجلة؛ gateway controls غير معروفة.
- لا operation-level RBAC أو branch authorization للميزات المستقبلية. Gym context guard لا يشكل سياسة مدفوعات أو إدارة أعضاء.
- توجد فترة بين membership/status check وقراءة response؛ revocation race behavior غير مختبر. كما أن JWT signing بعد registration commit يترك recovery gap محتملًا، وليس حادثة مثبتة.
- invariants للمبالغ والتواريخ وعدد branch grants ليست DB checks أو services منفذة. لا ندعي اكتشاف SQL injection أو XSS أو IDOR exploit دون دليل، ولا ندعي خلو التطبيق منها.

## Test inventory — ساكن، وليس نتائج تنفيذ

توجد **12 source spec files**: 46 plain it() و11 it.each() declarations. التوسع اليدوي وفق arrays والأدوار الخمسة الحالية يعطي 79 expected cases؛ ليس Jest discovery أو 79 passing tests. يوجد starter e2e واحد منفصل.

| Suite | Static expanded cases | نوع الدليل وحدوده |
|---|---:|---|
| AppController unit | 1 | controller مباشر؛ لا يثبت تسجيل route |
| AuthController | 3 | unit delegation |
| Auth HTTP | 10 | in-process Nest/JWT وبعض bcrypt؛ Prisma mocked |
| AuthService | 12 | services وtransaction fixture mocks |
| JwtAuthGuard | 4 | Passport wrapper behavior |
| JwtStrategy | 5 | current safe DB identity/status |
| GymsController | 2 | unit delegation |
| Gyms HTTP | 14 | auth/context/tamper checks؛ Prisma mocked |
| GymsService | 4 | scoped query/projection |
| CurrentGym decorator | 2 | verified context أو missing-context 500 |
| GymContext guard/service | 21 | CUID/status/roles/context checks |
| PrismaService | 1 | constructor يعتمد على environment |
| Separate starter e2e | 1 | stale GET / expectation، مع DB/config dependency |

تشمل الحالات المقروءة invalid/expired JWT، وDB role بدل claims، وinactive user، وتزوير query/body identity، وcross-Gym header denial، وعدم admin bypass، وحالات membership/Gym والـsafe projections. [src/auth/auth.http.spec.ts:35](D:/GymFlow/apps/backend/src/auth/auth.http.spec.ts:35)، [src/gyms/gyms.http.spec.ts:27](D:/GymFlow/apps/backend/src/gyms/gyms.http.spec.ts:27). لم تُشغّل الاختبارات ولا توجد measured coverage أو pass/fail report لهذه المهمة.

## Testing discrepancies

1. [test/app.e2e-spec.ts:19](D:/GymFlow/apps/backend/test/app.e2e-spec.ts:19) يتوقع GET / → 200 Hello World، بينما AppModule لا يسجل AppController. هذا static mismatch؛ ليس failed run، وقد تفشل التهيئة قبله بسبب DB/env.
2. [src/prisma/prisma.service.spec.ts:7](D:/GymFlow/apps/backend/src/prisma/prisma.service.spec.ts:7) يبني PrismaService حقيقيًا دون env/adapter mock، بينما constructor يحتاج DATABASE_URL.
3. test/jest-e2e.json إعداد مستقل لا يحمل نفس generated-import mapping وtransform exceptions الموجودة في unit config؛ التوافق غير مختبر.
4. direct service tests قد تتجاوز DTO validation pipeline. إثبات mass-assignment rejection يحتاج HTTP tests، وإثبات tenant FKs والعزل يحتاج قاعدة فعلية disposable.

## Missing SAST

CodeQL أو Semgrep داخل CI/worker مصرح. source upload/SCM access يحتاج موافقة. قراءة findings عبر MCP لا تثبت تشغيل scan جديد.

## Missing secret scanning

فحص repository/history مصرح مع redaction كامل؛ لا عرض قيم ولا اختبار صلاحية credentials على production.

## Missing container scanning

Trivy ضد image digest مصرح وDocker/IaC؛ لا production daemon/socket. postgres:17-alpine tag لا يثبت digest أو CVE state حاليًا.

## Missing DAST

local disposable test environment فقط، وpassive approved flows أولًا. لا public tunnel أو active DoS أو exploitation. spider يرسل طلبات وليس zero-interaction.

## Missing authentication/authorization verification

تشغيل existing suites لاحقًا داخل بيئة مصرح بها، ثم DB-backed tests للهوية والحالة وrole changes بين الطلبات وvalidation/error consistency.

## Missing multi-tenant isolation وIDOR verification

حسابات وموارد وهمية لناديين وأدوار مختلفة؛ lists/single-object reads/forged identities/inactive states. لا mutations قبل اعتماد scope، ولا تستطيع mock tests أو SAST وحدهما إثبات العزل.

## Missing API quality verification

التحقق من contracts وinput limits وerror redaction وpagination وoperation policies والـfinancial invariants بعد اعتماد business decisions. لا تنفذ تغييرات بوصفها جزءًا من التوثيق.

كل رقعة أو dependency/CI/DB change أو active test أو source upload جديد يبقى NEEDS APPROVAL.
