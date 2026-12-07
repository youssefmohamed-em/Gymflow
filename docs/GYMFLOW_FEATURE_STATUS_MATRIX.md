# GymFlow — مصفوفة حالة المزايا

تاريخ التقييم: 6 ديسمبر 2026، القاهرة. التصنيف يخص النسخة الحالية في المستودع، وليس رؤية المنتج أو نسخة منشورة غير مفحوصة. ترتبط جداول هذه الوثيقة عبر ID؛ الصف الواحد في الجدولين يمثل الميزة نفسها.

المراجع: [التقرير التقني](GYMFLOW_COMPLETE_PROJECT_REPORT.md)، [تقرير الأعمال](GYMFLOW_BUSINESS_REPORT.md)، [خارطة الطريق](GYMFLOW_PRODUCT_ROADMAP.md).

## 1. مفتاح الحالة والإثبات

| الرمز | الحالة الرسمية | ضابط الاستخدام |
|---|---|---|
| V | Implemented and verified — منفذ ومتحقق منه | تحقق محدد ومصرح بنطاقه فقط |
| I | Implemented but not fully tested — منفذ غير مختبر بالكامل | implementation يعمل منطقيًا وله بعض checks؛ لا اكتمال شامل |
| P | Partially implemented — منفذ جزئيًا | طبقات ناقصة؛ schema فقط ليست feature مكتملة |
| L | Planned but not implemented — مخطط وغير منفذ | يحتاج دليل خطة معتمدة؛ لا ميزات تُصنف كذلك لمجرد ورودها في brief |
| N | Not implemented — غير منفذ | لا تنفيذ في النطاق المفحوص |
| U | Not verified — غير متحقق منه | وضع runtime أو تشغيل خارجي مجهول |

لا ميزة أعمال كاملة مصنفة V في هذه النسخة: 54 unit tests ناجحة لا تعادل رحلة أعمال كاملة. لا اعتماد تلقائي لمقترحات roadmap، ولذلك لا صف L بلا دليل خطة معتمدة. P0 يمنع pilot/launch في scope المتفق عليه؛ P1 مهم للإكمال؛ P2 اختياري حسب السوق.

## 2. الغرض والمستخدم والقيمة والمتطلبات الناقصة

كل قيمة مستقبلية أدناه **مقترحة بعد الإكمال**؛ حدود القيمة الحالية يحددها جدول التنفيذ التالي.

| ID | الميزة | الغرض / المستخدم المستهدف | القيمة الحالية أو المستقبلية | المتطلبات الناقصة | الأولوية |
|---|---|---|---|---|---|
| F01 | Platform administration | تشغيل المنصة / Super Admin | هوية platform role موجودة؛ إدارة العملاء مستقبلية | admin workspace، customer lifecycle، audited support access | P1؛ lifecycle قبل البيع P0 |
| F02 | Gym management | ملف وإعدادات النادي / Owner, Admin | إنشاء النادي وقراءة بيانات محدودة حاليًا | update/settings/status workflow/ownership transfer | P0 |
| F03 | Gym onboarding | بدء استخدام النادي / Owner | signup ينشئ أول gym وOWNER | UI، إعداد الفروع، شروط وتحقق وتدريب؛ gym إضافي لمستخدم موجود | P0 |
| F04 | Branch management | إدارة المواقع / Owner, Manager | schema ينظم tenant/fروع مستقبلية | CRUD/status وbranch policy وUI واختبارات | P1 أو P0 للـmulti-branch |
| F05 | User management | دورة الهوية / المستخدم والإدارة | signup/login وactive check حاليًا | profile/reset/verification/deactivation/session management | P0 للـrecovery الأساسي |
| F06 | Staff management | تفويض الموظفين / Owner, Admin | إنشاء OWNER وقراءة عضوياته فقط | invite/accept/revoke/change role/branch grants | P0 |
| F07 | Roles and permissions | منع الوصول غير المصرح / كل الأدوار | roles مخزنة؛ active membership enforced | action RBAC وrole assignment policy وbranch enforcement | P0 قبل writes |
| F08 | Member management | سجل العميل / Receptionist, Manager | schema فقط؛ قيمة تشغيلية مستقبلية | identity policy، CRUD/search/import/status وUI | P0 |
| F09 | Membership plans | عرض خدمات ومدد وأسعار / Owner, Admin | schema فقط | CRUD/rules/validation/currency/versioning | P0 |
| F10 | Member subscriptions | ضبط صلاحية خدمة النادي / Staff, Member | schema فقط | activation/renew/expire/freeze/overlap/date rules/price snapshot | P0 |
| F11 | Attendance | إثبات الدخول والاستخدام / Receptionist, Manager | لا قيمة منفذة | Model وAPI وeligibility/duplicate/timezone/history | P0 للـpilot المقترح |
| F12 | QR attendance | تسريع الدخول / Staff, Member | غير منفذ | token generation/expiry/replay/offline/duplicate rules | P2 |
| F13 | Payments | تحصيل اشتراك العضو / Receptionist, Owner | Payment schema فقط | recording/confirm/refund/idempotency/reconciliation/provider إن اعتمد | P0 قبل تحصيل حقيقي |
| F14 | Invoices and receipts | إثبات المبلغ والخدمة / Staff, Member | غير منفذ | numbering/render/delivery/history/correction policy ومراجعة متخصصة | P1؛ إيصال التحصيل أساسي |
| F15 | Notifications | تواصل وتجديد / Staff, Member | غير منفذ | templates/channel/preferences/consent/retry/delivery log | P1/P2 حسب pilot |
| F16 | Reports and analytics | قرارات الإدارة / Owner, Manager | غير منفذ | تعريف metrics وscoped queries وfilters/export وvalidation | P1 للأساسي |
| F17 | Dashboard | رؤية يومية / Owner, Manager | welcome page لا dashboard | KPIs صحيحة وloading/error/empty وpermissions | P1 |
| F18 | Multi-language | فهم واجهة المنتج / عربي وإنجليزي | starter English فقط | catalogs/switcher/errors/date-number formatting | P0 للشريحة العربية |
| F19 | Arabic RTL | استخدام اتجاه عربي صحيح / مستخدم عربي | غير منفذ | direction/layout/tables/forms/icons/accessibility tests | P0 للشريحة العربية |
| F20 | SaaS billing | إيراد GymFlow / Operator, Gym Owner | Gym statuses فقط، لا billing | plans/periods/trial clock/invoices/renewal/grace/cancel/history | P0 قبل بيع الاشتراك |
| F21 | Multi-tenancy | فصل بيانات النوادي / كل العملاء | current gym membership validation موجود | كل API جديد scoped، real DB/HTTP tests، branch policies | P0 مستمر |
| F22 | Audit logs | مساءلة وتقصي / Owner, Operator | غير منفذ | events/actor/tenant/action/retention/access/redaction | P0 للعمليات الحساسة |
| F23 | Registration | إنشاء هوية ومالك أول / Owner | transaction user+gym+owner وتوقيع JWT | UI/full HTTP+DB tests وإجراءات failure recovery | P0 |
| F24 | Authentication/session | إثبات الهوية / User | login وJWT 15m وDB user reload | rate limits/reset/revocation/logout/session policy | P0 hardening |
| F25 | Gym discovery/context | اختيار نادٍ مسموح / Staff | mine/current endpoints | selector UI وAPI integration وexpanded tests | P0 |
| F26 | Member portal | self-service / Member | لا portal؛ Member ليس staff role | self-scoped APIs/UI/privacy/session وscope معتمد | P2 |
| F27 | Backup/monitoring/deployment | استمرارية الخدمة / Operator | Compose DB فقط | restore proof، deploy path/health/logging/alerts/runbooks | P0 قبل بيانات حقيقية |

## 3. مصفوفة الطبقات والاختبارات والحالة الإجمالية

DB تعني تعريف schema/migration في المصدر، لا applied tables متحققًا منها. «Unit ناجح» يعني subset المعزول المنفذ؛ HTTP specs مفحوصة فقط. جميع FE business integrations غائبة.

| ID | Frontend | Backend | Database | API | Tests | الإجمالي |
|---|---|---|---|---|---|---|
| F01 | N | seed فقط | User.platformRole | N | لا platform workflow tests؛ seed لم ينفذ | P |
| F02 | N | register + safe read فقط | Gym | POST register؛ GET current/mine جزئيًا | unit ناجح للجزء الموجود؛ DB غير مختبر | P |
| F03 | N | atomic first-gym signup | User/Gym/GymMembership | POST /auth/register | service/controller ناجحان؛ HTTP غير منفذ | P |
| F04 | N | N | Branch/StaffBranchAccess/MemberBranchAccess | N | لا CRUD أو DB constraints executed | P |
| F05 | N | auth وactive user فقط | User | register/login؛ لا management API | auth unit ناجح؛ lifecycle ناقص | P |
| F06 | N | OWNER signup وmembership reads | GymMembership/StaffBranchAccess | لا staff management API | existing context tests فقط | P |
| F07 | N | JWT+active-context؛ لا action RBAC | PlatformRole/GymRole/grants | guards لمساري gym؛ لا permission endpoints | guard unit لكل GymRole ناجح؛ no action/branch tests | P |
| F08 | N | N | Member | N | N | P |
| F09 | N | N | MembershipPlan | N | N | P |
| F10 | N | N | MemberSubscription/MemberBranchAccess | N | N | P |
| F11 | N | N | N | N | N | N |
| F12 | N | N | N | N | N | N |
| F13 | N | N | Payment وenums | N | لا financial workflow tests | P |
| F14 | N | N | N | N | N | N |
| F15 | N | N | N | N | N | N |
| F16 | N | N | لا report/aggregate implementation؛ models مصادر محتملة فقط | N | N | N |
| F17 | N؛ starter ليس dashboard | N | لا KPI logic | N | App starter tests غير منفذة؛ ليست dashboard tests | N |
| F18 | N؛ نص starter English ليس localization | N؛ errors English | لا catalogs | N | N | N |
| F19 | N | لا طبقة متعلقة | لا طبقة متعلقة | لا طبقة متعلقة | لا visual RTL checks | N |
| F20 | N | status gating فقط | GymStatus دون SaaS period/invoice | لا billing API | context status tests ناجحة؛ لا billing tests | P |
| F21 | N | scoped current/mine وmembership checks | gymId/composite FKs | GET mine/current | unit ناجح؛ mocked HTTP غير منفذ؛ DB/production U | P |
| F22 | N | N | N | N | N | N |
| F23 | N | normalization+bcrypt12+transaction+P2002 handling | User/Gym/GymMembership | POST /auth/register | unit ناجح؛ DB transaction حقيقي U | I للـBackend؛ end-to-end P |
| F24 | N | JWT strategy/guard/login | User؛ لا Session/RefreshToken | POST /auth/login؛ JWT protected gym reads | unit ناجح؛ HTTP specs غير منفذة | I للـBackend؛ end-to-end P |
| F25 | N | GymsService/context/decorator | Gym/GymMembership | GET /gyms/mine و/current | unit ناجح؛ HTTP specs غير منفذة | I للـBackend؛ end-to-end P |
| F26 | N | N | Member/User فقط لا portal policy | N | N | N كميزة portal |
| F27 | لا app deployment | لا API health/monitoring | Compose volume+healthcheck فقط | لا health API | no restore/deploy/load checks | P للإعداد المحلي؛ production U |

لا تُجمع الأرقام في نسبة «اكتمال»؛ تساوي وزن signup مع payments أو schema مع UI سيعطي تقديرًا مضللًا. حالات I في F23–25 تخص endpoints الموجودة، ولا تتعارض مع P للرحلة الكاملة.

## 4. أدلة المصدر لكل مجموعة

| IDs | الأدلة المباشرة | ما يثبته الدليل |
|---|---|---|
| F01/F05/F23/F24 | [auth.service.ts](../apps/backend/src/auth/auth.service.ts)، [auth.controller.ts](../apps/backend/src/auth/auth.controller.ts)، [DTOs](../apps/backend/src/auth/dto/register.dto.ts)، [JWT module](../apps/backend/src/auth/auth.module.ts)، [strategy](../apps/backend/src/auth/strategies/jwt.strategy.ts)، [seed](../apps/backend/prisma/seed.ts) | signup/login/claims/hash/active check/seed، وليس admin management |
| F02/F03/F06/F07/F21/F25 | [gyms.controller.ts](../apps/backend/src/gyms/gyms.controller.ts)، [gyms.service.ts](../apps/backend/src/gyms/gyms.service.ts)، [context guard](../apps/backend/src/gyms/guards/gym-context.guard.ts)، [CurrentGym](../apps/backend/src/gyms/decorators/current-gym.decorator.ts) | read endpoints وmembership/context؛ لا action CRUD أو branch enforcement |
| F04/F08/F09/F10/F13/F20 | [schema.prisma](../apps/backend/prisma/schema.prisma)، [init SQL](../apps/backend/prisma/migrations/20261121205133_init/migration.sql)، [Payment SQL](../apps/backend/prisma/migrations/20261122090526_add_payment_model/migration.sql) | تعريفات بيانات وقيود؛ لا API ولا applied DB proof |
| كل Frontend statuses وF17–19 | [routes](../apps/frontend/src/app/app.routes.ts)، [App](../apps/frontend/src/app/app.ts)، [template](../apps/frontend/src/app/app.html)، [config](../apps/frontend/src/app/app.config.ts)، [index](../apps/frontend/src/index.html) | empty routes وstarter وعدم وجود auth/HTTP/i18n/RTL integration |
| F11/F12/F14/F15/F16/F22/F26 | [AppModule](../apps/backend/src/app.module.ts)، [schema](../apps/backend/prisma/schema.prisma)، [routes](../apps/frontend/src/app/app.routes.ts) مع inventory source كامل | لا modules/controllers/models مخصصة لهذه المزايا في النطاق؛ لا استنتاج عن خدمات خارج المستودع |
| F27 | [Compose](../apps/backend/docker-compose.yaml)، [main](../apps/backend/src/main.ts)، [package](../apps/backend/package.json)، [Prisma config](../apps/backend/prisma7.config.ts) | DB dev setup/config/scripts؛ لا production operation verified |

## 5. دليل الاختبارات وحدوده

| الطبقة | الدليل | النتيجة |
|---|---|---|
| Auth isolated | [service spec](../apps/backend/src/auth/auth.service.spec.ts)، [controller spec](../apps/backend/src/auth/auth.controller.spec.ts)، [strategy spec](../apps/backend/src/auth/strategies/jwt.strategy.spec.ts)، [guard spec](../apps/backend/src/auth/guards/jwt-auth.guard.spec.ts) | ضمن 54 tests ناجحة؛ DB mocked |
| Gym isolated | [service spec](../apps/backend/src/gyms/gyms.service.spec.ts)، [controller spec](../apps/backend/src/gyms/gyms.controller.spec.ts)، [guard spec](../apps/backend/src/gyms/guards/gym-context.guard.spec.ts)، [decorator spec](../apps/backend/src/gyms/decorators/current-gym.decorator.spec.ts) | ضمن 54 tests ناجحة؛ جميع GymRole في context guard لا تعني صلاحيات actions |
| Starter isolated | [AppController spec](../apps/backend/src/app.controller.spec.ts) | ناجح معزولًا؛ لا يعني تسجيل GET / في AppModule |
| HTTP mock integration | [auth.http.spec](../apps/backend/src/auth/auth.http.spec.ts)، [gyms.http.spec](../apps/backend/src/gyms/gyms.http.spec.ts) | inspected فقط؛ لا نتيجة pass مدعاة |
| DB/E2E | [Prisma spec](../apps/backend/src/prisma/prisma.service.spec.ts)، [E2E](../apps/backend/test/app.e2e-spec.ts) | لم تنفذ؛ لا DB connection أو migrations checks |
| Frontend | [app.spec](../apps/frontend/src/app/app.spec.ts) | اختباران starter؛ لم ينفذا؛ لا business tests |
| Type/lint | tsc noEmit للجانبين؛ ESLint no-fix | نجحا؛ warning main.ts:16؛ لا production build أو coverage |

**الفاصل الحاسم للتسليم:** لا يمكن تسويق ميزة باعتبارها مكتملة لمجرد وجود model أو enum أو test declaration. نقطة القبول لكل ميزة هي رحلة أعمال مصرح بها وقابلة للاستخدام ومختبرة ببيانات معزولة، ثم تحقق التشغيل المناسب قبل الإطلاق.
