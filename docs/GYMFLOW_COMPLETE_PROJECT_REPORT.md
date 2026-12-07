# GymFlow — التقرير التقني الشامل

تاريخ التقييم: 6 ديسمبر 2026، بتوقيت القاهرة. المستودع: `D:/GymFlow`. المرجع الذي جرى فحصه: `ab7f5cc318002fe70ec40693de1c937b1ed5b411`، مع فحص الملفات المحلية الحالية.

## 1. النتيجة التنفيذية

GymFlow حاليًا **أساس Backend مبكر لمنتج إدارة نوادٍ متعدد المستأجرين، وليس نظامًا تشغيليًا مكتملًا أو SaaS جاهزًا للبيع**. توجد أربعة endpoints مسجلة: التسجيل، الدخول، قائمة نوادي المستخدم، وقراءة سياق نادي مصرح به. توجد عشرة Models وأحد عشر Enum في Prisma، لكن معظم مجالات الأعمال لا تتجاوز تعريف البيانات. الواجهة Angular starter بدون صفحات أعمال أو اتصال API.

التسجيل ينشئ User وGym بحالة TRIAL وGymMembership نشطة بدور OWNER داخل transaction. يوجد JWT لمدة 15 دقيقة، وإعادة تحقق من المستخدم من DB، وحارس يتحقق من ارتباط المستخدم بالنادي. لا يوجد نظام تشغيل للأعضاء أو الحضور أو التحصيل أو SaaS billing. لا يصح تقديم هذه المجالات للعملاء بوصفها مزايا حالية.

اجتازت الاختبارات المعزولة المنفذة 54 test في 9 suites. نجح TypeScript للجانبين وESLint للـBackend مع warning واحد. هذه النتائج لا تثبت تشغيل PostgreSQL أو صحة migrations المطبقة أو نجاح المنتج من المتصفح أو جاهزية الإنتاج.

الوثائق المكملة: [تقرير الأعمال](GYMFLOW_BUSINESS_REPORT.md)، [خارطة الطريق](GYMFLOW_PRODUCT_ROADMAP.md)، [مصفوفة المزايا](GYMFLOW_FEATURE_STATUS_MATRIX.md).

## 2. النطاق ومنهج الإثبات

تم فحص ملفات source غير المولدة في الجانبين، modules/controllers/services/DTOs/guards/decorators، الاختبارات، Prisma schema وملفي SQL migration وseed، إعدادات TypeScript وAngular وNest وJest وESLint، package manifests وlockfiles، Compose، `.env.example`، هيكل infra، ووثائق discovery الموجودة. الملفات المولدة وdist وtooling skills ليست مزايا منتج مستقلة. `infra/` موجود دون ملفات تنفيذ نشر. توجد نسخ tooling instructions ضمن مجلدات أدوات التطوير؛ ليست تكاملات حية مثبتة.

الأولوية في الإثبات للكود المسجل في AppModule، ثم service/schema/migrations، ثم الاختبارات، ثم الوثائق. أُعيد فحص الوقائع الموجودة في `docs/project-discovery/` ولم يُنقل منها ادعاء runtime أو CVE تاريخي باعتباره نتيجة جديدة. المثال: إشارة قديمة لخطر بيانات Compose لا تصف الوضع الحالي الذي يستخدم متغيرات مطلوبة فارغة القيم في template.

لم تُفتح ملفات `.env` أو سجلات عملاء، ولم تُنفذ migrations أو seed أو تثبيت dependencies أو اتصال إنتاج أو scan شبكي أو اختبار هجومي. التعديل المصرح به يقتصر على التقارير الأربعة المطلوبة. لا شهادة أمنية ولا بحث سوق حي.

### مفردات الحالة

| الحالة | المقصود |
|---|---|
| منفذ ومتحقق منه — Implemented and verified | سلوك محدد له دليل source وفحص منفذ مذكور؛ نطاق التحقق محصور ولا يعني اعتماد المنتج كله |
| منفذ لكن غير مختبر بالكامل — Implemented but not fully tested | implementation قائم؛ تنقصه طبقات اختبار أو runtime أو DB حقيقية |
| منفذ جزئيًا — Partially implemented | بعض الطبقات موجودة؛ مثل schema دون service أو UI |
| مخطط وغير منفذ — Planned but not implemented | خطة معتمدة مثبتة دون تنفيذ؛ مقترحات هذا التقرير ليست اعتمادًا تلقائيًا |
| غير منفذ — Not implemented | لم يوجد تنفيذ في النطاق المفحوص |
| غير متحقق منه — Not verified | معلومة runtime/خارج المستودع لا تكفي الملفات لإثباتها |

حالات التكامل: CONFIGURED تعني إعدادًا محفوظًا، VERIFIED تعني فحصًا حيًا محددًا نجح، AUTHENTICATION REQUIRED تعني عائق مصادقة مثبتًا، NOT AVAILABLE تعني عدم توافر الأداة/الخدمة، NOT CONFIGURED تعني غياب الإعداد، وNEEDS APPROVAL تعني إجراءً مقترحًا يحتاج موافقة. لا يُستنتج فشل المصادقة من عدم تنفيذ الاتصال.

## 3. هيكل المشروع والإصدارات

| الموضع | المحتوى الفعلي | الملاحظة |
|---|---|---|
| `apps/frontend/` | Angular standalone، HTML/SCSS، Karma/Jasmine | starter فقط |
| `apps/backend/src/auth/` | AuthModule وcontroller/service وDTOs وJWT | تسجيل ودخول وحماية الطلب |
| `apps/backend/src/gyms/` | GymsModule وcontroller/service وcontext guard/decorator | قراءتان فقط |
| `apps/backend/src/prisma/` | PrismaModule global وPrismaService | pg adapter وconnect/disconnect |
| `apps/backend/src/generated/prisma/` | Prisma generated client | ليس domain implementation |
| `apps/backend/prisma/` | schema وseed وmigrations | تعريفات، وليست إثبات DB مطبقة |
| `apps/backend/test/` | starter E2E وJest config | غير منفذ في التقييم |
| `apps/backend/dist/` | build artifacts متتبعة في Git | وجودها لا يثبت freshness أو نجاح build جديد |
| `docs/project-discovery/` | تحليل سابق وأدلة وحالة تسليم | سياق ثانوي، دون تعديل |
| `infra/` | مجلد دون ملفات نشر | لا deployment pipeline مثبت |
| `.gitignore` | تجاهل `.env` و`.env.*` مع استثناء example | لا يثبت فحص تاريخ Git للأسرار |

| التقنية | manifest | lockfile الحالي |
|---|---|---|
| Angular core | `^20.3.0` | `20.3.35` |
| Angular CLI | `^20.3.43` | `20.3.43` |
| NestJS core | `^11.0.1` | `11.2.10` |
| Prisma client | `^7.10.0` | `7.10.0` |
| Backend TypeScript | `^5.7.3` | `5.9.3` |
| Frontend TypeScript | `~5.9.2` | `5.9.3` |
| PostgreSQL | Compose image | `17-alpine`؛ الإصدار الجاري غير متحقق منه |

المصادر: [Backend package](../apps/backend/package.json)، [Backend lock](../apps/backend/package-lock.json)، [Frontend package](../apps/frontend/package.json)، [Frontend lock](../apps/frontend/package-lock.json)، [Compose](../apps/backend/docker-compose.yaml). لا يُفترض أن النسخة المنشورة أو بيئة أخرى تطابق lockfiles.

## 4. المعمارية ومسار الطلب

```mermaid
flowchart LR
  UI[Angular starter] -. "اتصال API غير منفذ" .-> API[NestJS]
  Client[HTTP client] --> V[ValidationPipe]
  V --> API
  API --> Auth[AuthModule]
  API --> Gyms[GymsModule]
  Auth --> Prisma[PrismaService / pg adapter]
  Gyms --> Prisma
  Prisma --> DB[(PostgreSQL)]
  Config[Environment configuration] --> API
```

الرسم يصف dependencies في المصدر؛ PostgreSQL ليس اتصالًا اختُبر هنا. Shared-schema multi-tenancy مبني على `gymId` وعلاقات مركبة، وليس database منفصلة لكل عميل.

```mermaid
sequenceDiagram
  participant C as HTTP client
  participant J as JwtAuthGuard / JwtStrategy
  participant G as GymContextGuard
  participant S as GymsService
  participant P as Prisma
  C->>J: GET /gyms/current + Bearer token
  J->>J: signature + expiry + sub
  J->>P: active User by sub
  J->>G: authenticated request.user
  G->>G: validate X-Gym-Id / clear prior context
  G->>S: resolveGymContext(user.id, gymId)
  S->>P: GymMembership by userId_gymId
  S->>S: ACTIVE membership + TRIAL/ACTIVE Gym
  S-->>G: frozen verified context
  G->>S: controller + CurrentGym -> getCurrentGym
  S->>P: safe Gym fields by verified gymId
  S-->>C: gym + membership
```

Guards تسبق controller. ValidationPipe يطبق DTO validation على auth bodies؛ لا يوجد DTO body في GET الحالي. غياب membership يؤدي إلى استعلام إضافي لتمييز 404 للنادي المفقود عن 403 للنادي الموجود.

```mermaid
sequenceDiagram
  participant C as Client
  participant A as AuthService
  participant D as Database
  participant T as JWT
  C->>A: register DTO
  A->>A: normalize + validate + bcrypt cost 12
  A->>D: transaction User + TRIAL Gym + ACTIVE OWNER
  D-->>A: committed records
  A->>T: sign 15m token
  A-->>C: safe user + gym + accessToken
  C->>A: login DTO
  A->>D: user by normalized email
  A->>A: active user + bcrypt.compare
  A->>T: sign 15m token
  A-->>C: safe user + accessToken
```

توقيع token يحدث بعد commit التسجيل؛ فشل التوقيع قد يترك الحساب والنادي منشأين رغم فشل الاستجابة. هذه حالة تصميم محتملة وليست حادثًا مرصودًا. لا refresh/logout/reset password أو email verification.

```mermaid
flowchart TD
  R[Authenticated user] --> M[GET /gyms/mine]
  M --> L[Own memberships including invited/suspended]
  R --> H[X-Gym-Id]
  H --> K{Membership for user and gym?}
  K -->|No| X[403 or 404]
  K -->|Yes| A{Membership ACTIVE and Gym operational?}
  A -->|No| F[403]
  A -->|Yes| C[Verified gym context]
  C --> Q[Scoped current gym read]
```

لا يثق المسار في `userId` أو role من body/query. تبديل header يختار ناديًا لكن لا يمنح صلاحية إليه. لا RLS في migrations ولا Prisma extension عام يفرض tenant تلقائيًا؛ كل query مستقبلي يحتاج مراجعة scope.

## 5. تدقيق Backend لكل Module

| Module / الملفات | المسؤولية والمنطق | العقود والحماية | DB والاختبارات | النقص |
|---|---|---|---|---|
| [AppModule](../apps/backend/src/app.module.ts) و[main](../apps/backend/src/main.ts) | Config global؛ imports Prisma/Auth/Gyms؛ listen PORT أو 3000 | ValidationPipe: whitelist وforbidNonWhitelisted وtransform | لا business model؛ starter AppController test معزول | لا API health أو Swagger أو global exception mapping مخصص أو interceptors مخصصة |
| [AuthModule](../apps/backend/src/auth/auth.module.ts) | Passport JWT؛ secret مطلوب؛ TTL 15m | controller public، DTOs وتوقيع token | User/Gym/GymMembership؛ service/controller/strategy/guard tests وHTTP specs | لا recovery/sessions/email verification/abuse protection |
| [AuthService](../apps/backend/src/auth/auth.service.ts) | normalize، uniqueness precheck، bcrypt 12، transactional signup؛ P2002 إلى 409؛ login safe fields | حد كلمة مرور 72 UTF-8 bytes؛ حالة User ACTIVE | mocks تختبر التسجيل والدخول والرفض | signup existing user لنادٍ إضافي غير متاح؛ token issuance بعد commit |
| [GymsModule](../apps/backend/src/gyms/gyms.module.ts) | imports Auth؛ exports service/context guard | JWT لكل controller؛ context guard لمسار current فقط | Gym/GymMembership؛ controller/service/guard/decorator وHTTP specs | لا CRUD أو تغيير حالة أو ownership transfer |
| [GymsService](../apps/backend/src/gyms/gyms.service.ts) | list own memberships مرتبة createdAt؛ resolve membership/status؛ safe current read | context موثوق ومجمد؛ لا super-admin bypass | لا reads لأعضاء نادي آخر في المنطق الحالي | لا action RBAC أو branch policy؛ status-check ثم read منفصلان |
| [PrismaModule](../apps/backend/src/prisma/prisma.module.ts) و[service](../apps/backend/src/prisma/prisma.service.ts) | global client باستخدام DATABASE_URL وPrismaPg | يفشل constructor إن غاب DATABASE_URL؛ connect/init وdisconnect/destroy | PrismaService spec مجرد تعريف دون DB behavior | لا query tenant enforcement أو retry/observability/transaction policy عامة |

ملفات starter [AppController](../apps/backend/src/app.controller.ts) و[AppService](../apps/backend/src/app.service.ts) موجودة وتعيد Hello World، لكن **غير مسجلة في AppModule**؛ لذلك لا يوجد GET `/` فعلي مسجل، ولا health endpoint مشتق منها. لا modules للأعضاء أو الفروع أو الحضور أو المدفوعات أو التقارير.

### DTOs وvalidation

| DTO | المدخلات والقيود الفعلية |
|---|---|
| [RegisterDto](../apps/backend/src/auth/dto/register.dto.ts) | firstName/lastName strings غير فارغة بحد 50؛ email صالح بحد 254؛ password string بطول أدنى 8؛ phone اختياري string بحد 20؛ gymName غير فارغ بحد 100؛ gymSlug غير فارغ بحد 100 ويطابق lowercase alphanumeric مع hyphens داخلية |
| [LoginDto](../apps/backend/src/auth/dto/login.dto.ts) | email صالح وغير فارغ؛ password string غير فارغ وبحد أدنى 8 |

الـservice يحذف مسافات الأسماء وemail/slug ويحولهما إلى lowercase؛ لكن DTO validation يسبق ذلك: uppercase slug والمسافات المخالفة قد تُرفض قبل normalization. لا تحقق phone format أو max طول login email في DTO. password حدها 72 bytes في service، وليس 72 حرفًا؛ مهم للنص العربي. seed يتحقق من الوجود و72 bytes لكنه لا يفرض حد DTO الأدنى نفسه.

تستخدم الأخطاء Nest exceptions: BadRequest/Unauthorized/Forbidden/NotFound/Conflict، وتُترك غير المتوقعة للمعالجة الافتراضية. لا يوجد error envelope تجاري موحد أو localization للرسائل. لا Swagger/OpenAPI في dependencies أو bootstrap.

## 6. API inventory الكامل

لا global API prefix أو versioning معرف في bootstrap. مسارات الجدول نسبية إلى API host. المسارات الموجودة داخل test-only controllers لا تدخل هذه القائمة.

| Method / Route | Controller / Purpose | Auth / headers / roles | Request | Success | أخطاء متوقعة من المصدر | Tests / الحالة |
|---|---|---|---|---|---|---|
| POST `/auth/register` | AuthController.register؛ إنشاء الهوية وأول Gym | public؛ JSON body؛ لا role من العميل | RegisterDto | 201: message, accessToken, tokenType=`Bearer`, expiresIn=`15m`, user, gym | 400 DTO/حقول إضافية/أسماء فارغة/كلمة مرور طويلة؛ 409 email أو slug أو البريد المحجوز؛ 500 خطأ غير متوقع | auth.controller.spec وauth.service.spec منفذان؛ auth.http.spec مفحوص فقط؛ منفذ غير مختبر بالكامل |
| POST `/auth/login` | AuthController.login؛ الدخول | public؛ JSON body | LoginDto | 200: message, accessToken, tokenType, expiresIn, user | 400 DTO/72-byte limit؛ 401 مستخدم مفقود أو inactive أو password خاطئ؛ 500 dependency error | controller/service منفذان؛ HTTP spec غير منفذ؛ منفذ غير مختبر بالكامل |
| GET `/gyms/mine` | GymsController.getMyGyms؛ قائمة عضويات الموظف الخاصة بالمستخدم | Authorization: Bearer؛ User ACTIVE؛ لا X-Gym-Id مطلوب؛ لا role allowlist | لا DTO/body؛ userId query لا يحدد الهوية | 200 array من `{gym,membership}`؛ يمكن أن تكون فارغة | 401 token مفقود/غير صالح/منتهي أو مستخدم غير نشط؛ 500 DB error | service/controller/JWT unit منفذة؛ gyms.http.spec غير منفذ؛ منفذ غير مختبر بالكامل |
| GET `/gyms/current` | GymsController.getCurrentGym؛ قراءة النادي المختار | Bearer + X-Gym-Id CUID؛ عضوية ACTIVE؛ Gym TRIAL/ACTIVE؛ كل GymRole مقبول | header فقط؛ role وuserId لا يُؤخذان من body/query | 200 `{gym,membership}` | 400 header مفقود/غير صالح؛ 401 JWT/user؛ 403 nonmember/inactive membership/non-operational gym؛ 404 gym مفقود؛ 500 سياق داخلي مفقود أو خطأ dependency | service/controller/guard/decorator unit منفذة؛ HTTP spec غير منفذ؛ منفذ غير مختبر بالكامل |

مصادر التسجيل: [auth.controller.ts](../apps/backend/src/auth/auth.controller.ts)، [gyms.controller.ts](../apps/backend/src/gyms/gyms.controller.ts)، [app.module.ts](../apps/backend/src/app.module.ts).

### شكل البيانات الراجعة

- `gym`: id/name/slug/status فقط في المسارات الحالية؛ لا phone/email/branches.
- `membership`: id/role/status. قائمة mine تشمل INVITED وSUSPENDED أيضًا؛ هذه ليست صلاحية استخدام current.
- `register.user`: id/firstName/lastName/email/phone/status/platformRole/createdAt.
- `login.user`: id/firstName/lastName/email/phone/status/platformRole، دون createdAt.
- `passwordHash` لا يعود في success payload. JWT يحمل sub وuserId وplatformRole، لكن strategy تعيد المستخدم والدور من DB بدل الثقة في role claim.
- errors تعتمد شكل Nest الافتراضي بحسب exception؛ لا عقد response schema مولد أو مفحوص حيًا.

لا يوجد pagination للقائمة mine؛ حاليًا هي قائمة عضويات مستخدم وليست endpoint لعرض قاعدة الأعضاء. لا API لإدارة branch/member/plan/subscription/payment أو SaaS invoice.

### Angular مع API

**لا اتصال حاليًا**: لا provideHttpClient أو HttpClient service أو interceptor أو token storage أو auth guard أو environment API URL أو proxy في frontend المفحوص. مقترح لاحق: ApiClient موحد، auth session policy، gym selector، header X-Gym-Id من سياق UI موثوق من حيث الاستخدام، مع اعتبار Backend مصدر الصلاحية. إن كان origin مختلفًا، يجب تعريف CORS صريح حسب بيئة النشر؛ `enableCors()` غير موجود، وهذا لا يعني CORS مفتوحًا.

## 7. تدقيق Frontend

| العنصر | الواقع والدليل | أثره على الأعمال |
|---|---|---|
| Bootstrap | [main.ts](../apps/frontend/src/main.ts) يستدعي bootstrapApplication | هيكل تشغيل Angular |
| App | [app.ts](../apps/frontend/src/app/app.ts) standalone يستورد RouterOutlet وsignal title=`frontend` | ليس dashboard |
| Routing | [app.routes.ts](../apps/frontend/src/app/app.routes.ts): routes فارغة | لا صفحات login/register/gym/member |
| Template/layout | [app.html](../apps/frontend/src/app/app.html): Angular welcome وروابط وثائق/اجتماعية وrouter-outlet | ليست شاشة أعمال أو prototype متكامل |
| State | signal واحد للعنوان؛ لا store/domain state | لا auth/gym/session state |
| Forms/validation | لا forms أعمال؛ وجود @angular/forms dependency فقط | لا registration أو intake قابل للاستخدام |
| Services/models | لا API/domain services أو frontend DTO models | لا integration مع Nest |
| Styling | inline starter CSS في app.html؛ app.scss فارغ؛ styles.scss تعليق | لا design system أو UI library خارج Angular |
| Loading/error/empty | global browser error listeners وconsole.error عند bootstrap فقط | لا API retry/401 handling أو feedback خاص بالأعمال |
| Localization | index.html lang=en؛ لا translation catalogs أو language switch | Arabic/English غير منفذتين كنظام localization |
| RTL | لا dir=rtl أو تبديل direction | غير منفذ |
| Responsive | starter CSS يحوي media query؛ viewport موجود | لا إثبات usability لصفحات أعمال غير موجودة |
| Tests | app.spec.ts: إنشاء App وHello frontend | لا اختبار user journeys |

الـTypeScript strict وAngular strictTemplates معدان في [tsconfig.json](../apps/frontend/tsconfig.json). نجاح `tsc` لا يساوي Angular template compilation أو production build. لم يُفتح browser أو يجر visual/a11y/mobile runtime test. لا شاشات أعمال ظاهرة بلا backend integration؛ الموجود كله starter بلا integration.

### ربط مجالات الأعمال بالواجهة

| مجال الأعمال | صفحة/route/component فعلي | API frontend | النتيجة |
|---|---|---|---|
| التسجيل والدخول | لا يوجد | لا يوجد | Backend فقط |
| اختيار النادي/current gym | لا يوجد | لا يوجد | Backend read فقط |
| Platform/Gym/Branch/Staff/User management | لا يوجد | لا يوجد | لا إدارة عبر UI |
| Members/Plans/Subscriptions | لا يوجد | لا يوجد | schema فقط |
| Attendance/QR | لا يوجد | لا يوجد | غير منفذ |
| Payments/Invoices/SaaS billing | لا يوجد | لا يوجد | Payment schema فقط؛ الباقي غائب |
| Notifications/Reports/Dashboard | لا يوجد | لا يوجد | غير منفذ |
| Arabic/English/RTL/Audit viewer | لا يوجد | لا يوجد | غير منفذ |

## 8. قاعدة البيانات — كل Models

المصدر المرجعي: [schema.prisma](../apps/backend/prisma/schema.prisma). كل `id` من نوع String مع cuid افتراضي؛ كل models لها createdAt، ومعظمها updatedAt باستثناء link models StaffBranchAccess وMemberBranchAccess اللذين لهما createdAt فقط. تواريخ `@updatedAt` يديرها Prisma؛ لا تعني triggers لكل writers خارجيين.

| Model | المعنى والحقول المهمة | العلاقات/ownership | القيود والفهارس/الدورة الحالية |
|---|---|---|---|
| User | الهوية العامة: firstName,lastName,email,passwordHash,phone?,status=ACTIVE,platformRole=USER | global؛ gymMemberships وgymMembers؛ ليس tenant-owned | email unique؛ index status؛ التسجيل/login فقط؛ لا حذف/استعادة API |
| Gym | جذر tenant: name,slug,email?,phone?,status=TRIAL | memberships,branches,members,membershipPlans | slug unique؛ index status؛ التسجيل ينشئه؛ لا trial dates أو SaaS subscription |
| GymMembership | علاقة موظف بالنادي: userId,gymId,role,status=INVITED,joinedAt? | User/Gym بـRestrict؛ branch grants وpaymentsReceived | unique(userId,gymId) و(id,gymId)؛ indexes(gymId,role/status)؛ التسجيل ينشئ OWNER ACTIVE فقط |
| Branch | فرع: gymId,name,code?,phone?,address?,status=ACTIVE | Gym Restrict؛ staffAccess/memberBranchAccess/payments | unique(gymId,name/code)،(id,gymId)؛ index(gymId,status)؛ schema فقط |
| StaffBranchAccess | منح فرع لموظف: gymId,membershipId,branchId | composite FKs إلى عضوية وفرع نفس gym؛ Cascade على الطرفين | unique(membershipId,branchId)؛ index(gymId,branchId)؛ لا guard يستخدمه |
| Member | عميل النادي: userId,gymId,status=ACTIVE | User وGym Restrict؛ subscriptions | unique(userId,gymId)،(id,gymId)؛ index(gymId,status)؛ يتطلب User حتى دون portal |
| MembershipPlan | خطة نادي: gymId,name,description?,accessType,durationDays,price Decimal(10,2),isActive=true | Gym Restrict؛ subscriptions | unique(id,gymId)؛ index(gymId,isActive)؛ لا currency أو versioning للخطة |
| MemberSubscription | اشتراك عضو: gymId,memberId,planId,accessType snapshot,status=PENDING,startDate,endDate | member وplan composite Restrict؛ branches/payments | unique(id,gymId)؛ indexes(gymId,status),(memberId,status),endDate؛ لا transition engine |
| MemberBranchAccess | فروع مسموحة للاشتراك: gymId,subscriptionId,branchId | subscription composite Cascade؛ branch composite Restrict | unique(subscriptionId,branchId)؛ index(gymId,branchId)؛ cardinality وفق accessType غير مفروضة |
| Payment | تحصيل اشتراك عضو: gymId,subscriptionId,branchId,receivedByMembershipId,amount Decimal(10,2),currency=EGP,method,status=PENDING,reference?,notes?,paidAt? | composite Restrict للاشتراك والفرع وموظف التحصيل | indexes(gymId,status),subscriptionId,(branchId,createdAt),(receivedByMembershipId,createdAt),paidAt؛ لا gateway أو API |

### جميع Enums والقيم

| Enum | القيم |
|---|---|
| PlatformRole | USER, SUPER_ADMIN |
| GymRole | OWNER, ADMIN, MANAGER, TRAINER, RECEPTIONIST |
| BranchAccess | SINGLE_BRANCH, ALL_BRANCHES, SELECTED_BRANCHES |
| MemberStatus | ACTIVE, INACTIVE |
| SubscriptionStatus | PENDING, ACTIVE, EXPIRED, CANCELLED, SUSPENDED |
| UserStatus | ACTIVE, INACTIVE |
| GymStatus | TRIAL, ACTIVE, SUSPENDED, CANCELLED |
| GymMembershipStatus | INVITED, ACTIVE, SUSPENDED |
| BranchStatus | ACTIVE, INACTIVE |
| PaymentMethod | CASH, CARD, INSTAPAY, OTHER |
| PaymentStatus | PENDING, PAID, FAILED, REFUNDED |

Enum ليس state machine. INSTAPAY قيمة تخزين لا تثبت تكامل دفع، وGymStatus ليس اشتراك SaaS كاملًا.

```mermaid
erDiagram
  User ||--o{ GymMembership : staff_identity
  User ||--o{ Member : customer_identity
  Gym ||--o{ GymMembership : staff
  Gym ||--o{ Branch : branches
  Gym ||--o{ Member : members
  Gym ||--o{ MembershipPlan : plans
  GymMembership ||--o{ StaffBranchAccess : grants
  Branch ||--o{ StaffBranchAccess : access
  Member ||--o{ MemberSubscription : subscribes
  MembershipPlan ||--o{ MemberSubscription : defines
  MemberSubscription ||--o{ MemberBranchAccess : access
  Branch ||--o{ MemberBranchAccess : permitted
  MemberSubscription ||--o{ Payment : payments
  Branch ||--o{ Payment : collection_branch
  GymMembership ||--o{ Payment : collector
```

`Payment.gymId` يربطه بالنادي عبر العلاقات المركبة، وليس relation مستقلة مباشرة إلى Gym. هذه العلاقات تمنع الربط عبر tenants إذا طُبقت migrations كما هي؛ لا تمنع SELECT غير scoped.

### migrations وسلامة البيانات

1. [20261121205133_init](../apps/backend/prisma/migrations/20261121205133_init/migration.sql): تسعة جداول وتسعة enums والقيود المركبة والفهارس.
2. [20261122090526_add_payment_model](../apps/backend/prisma/migrations/20261122090526_add_payment_model/migration.sql): Payment وPaymentMethod/PaymentStatus وفهارس وعلاقات التحصيل.

لم تُفحص DB `_prisma_migrations` ولم يُنفذ migrate/status/validate. التطابق المقصود بين schema وSQL مفحوص نصيًا؛ applied state غير متحقق منه.

| موضوع | ما تضمنه التعريفات | ما ينقص/الإجراء المقترح |
|---|---|---|
| Tenant integrity | composite FKs للربط tenant-owned | integration tests مع PostgreSQL؛ scope لكل read/write |
| Uniqueness | email/slug وروابط identity/gym والفروع | case-insensitive uniqueness على DB غير معرف؛ service normalization لا يحمي writers آخرين |
| Optional branch code | unique مع nullable code | تكرار NULL ممكن في PostgreSQL؛ مطلوب تقرير إن كان مقصودًا |
| Monetary correctness | Decimal(10,2)، currency string | لا CHECK لمنع amount/price السالب؛ لا currency allowlist أو idempotency/reference uniqueness أو reconciliation |
| Subscription correctness | member/plan نفس gym؛ accessType snapshot | لا CHECK startDate<endDate أو durationDays>0؛ لا overlap/renewal policy أو price/duration snapshot |
| Branch policy | grants مرتبطة بنفس gym | لا تحقق SINGLE_BRANCH=فرع واحد أو SELECTED_BRANCHES غير فارغة أو status الفرع |
| Deletion | Restrict للكيانات الأساسية، Cascade لبعض links | لا delete API أو soft-delete شامل أو retention/anonymization policy؛ paid data تحتاج سياسة مراجعة |
| Indexing/scalability | tenant/status ومواعيد انتهاء ومدفوعات وفروع | لا قياس query plans أو volumes أو pooling limits؛ لا claim performance |
| Recovery | volume محلي في Compose | volume ليس backup؛ يلزم encrypted backup وrestore drill وRPO/RTO معتمدان |

## 9. الأدوار والصلاحيات الفعلية

تفصيل business responsibilities في [تقرير الأعمال](GYMFLOW_BUSINESS_REPORT.md). المصفوفة هنا تصف code enforcement، لا صلاحيات متوقعة من اسم الدور.

| الدور/الهوية | الدخول إن User ACTIVE | mine الخاصة به | current مع membership ACTIVE وGym operational | CRUD أعمال | Branch scoping |
|---|---|---|---|---|---|
| Platform USER | نعم مع password صحيح | نعم | عند توافر الشروط | لا endpoints | غير منفذ |
| SUPER_ADMIN | نعم | نعم | نفس الشروط؛ لا bypass | لا platform APIs | غير منفذ |
| OWNER | نعم | نعم | نعم | غير منفذ | غير منفذ |
| ADMIN | نعم | نعم | نعم | غير منفذ | غير منفذ |
| MANAGER | نعم | نعم | نعم | غير منفذ | غير منفذ |
| TRAINER | نعم | نعم | نعم | غير منفذ | غير منفذ |
| RECEPTIONIST | نعم | نعم | نعم | غير منفذ | غير منفذ |
| Member دون staff membership | نعم إن له credentials صحيحة | فارغة إن لا staff memberships | لا بمجرد كونه Member | لا member APIs | غير منفذ |
| INVITED/SUSPENDED GymMembership | حساب User مستقل | تظهر حالتها | مرفوض | غير منفذ | غير منفذ |

لا RolesGuard أو action permissions أو branch guard. الأدوار مخزنة وراجعة للعميل، لكنها لا تفرق سلطات المسارين الحاليين. لا privilege escalation مثبت من CRUD غير موجود. قبل إضافة writes يلزم policy صريحة، لا يكفي نسخ JWT guard. التسجيل لا يقبل platformRole/role/status من العميل، والـwhitelist يرفض حقولًا غير معروفة.

## 10. الأمن وMulti-tenancy

### حمايات مثبتة في المصدر واختبارات الوحدة المحددة

- bcrypt cost 12 وحد 72 UTF-8 bytes؛ لا passwordHash في payload الناجح. [AuthService](../apps/backend/src/auth/auth.service.ts).
- JWT secret مطلوب عبر getOrThrow؛ expiration 15m؛ strategy تتحقق من expiry ثم تجلب User ACTIVE من DB. [AuthModule](../apps/backend/src/auth/auth.module.ts)، [JwtStrategy](../apps/backend/src/auth/strategies/jwt.strategy.ts).
- `X-Gym-Id` لا يُعتمد كدليل تفويض: يجب CUID v1 ثم membership باستخدام authenticated userId/gymId، وحالات نشطة، مع إزالة context القديم وObject.freeze. [guard](../apps/backend/src/gyms/guards/gym-context.guard.ts)، [service](../apps/backend/src/gyms/gyms.service.ts).
- لا bypass لـSUPER_ADMIN في tenant read. لا SQL خام في application queries المفحوصة؛ لا SQL injection مثبت.
- seed يأخذ password من environment ويرفض ترقية regular user الموجود تلقائيًا. لم يُنفذ seed. [seed.ts](../apps/backend/prisma/seed.ts).

### Findings وحدودها

| ID / الأولوية | الدليل والفجوة | الأثر والحدود | توصية تحتاج اعتمادًا منفصلًا قبل patch |
|---|---|---|---|
| SEC-01 / P0 قبل التعريض العام | لا rate limiting/lockout في auth/bootstrap/modules | brute-force/abuse محتمل؛ لم يُختبر هجوميًا؛ upstream controls غير متحقق منها | تحديد per-IP/per-account limits وmonitoring ثم implementation معتمد |
| SEC-02 / P0 نشر | [Compose](../apps/backend/docker-compose.yaml) ينشر `5433:5432` دون host IP | تعرض DB يعتمد firewall/runtime؛ ليس إثبات منفذ مكشوف حيًا | local bind إلى loopback أو private DB network للإنتاج وفق topology |
| SEC-03 / P1 | login يكشف inactive user قبل password verification؛ register يميز existing email | account enumeration منخفض الخطورة؛ لا بيانات سرية مثبتة | سياسة errors متسقة وabuse control |
| SEC-04 / P1 | nonmember:403 وmissing gym:404 | كشف وجود tenant ID معلوم/مخمن؛ لا كشف بيانات النادي | تقييم uniform denial وفق سياسة المنتج |
| SEC-05 / P0 قبل writes | roles وbranch grants بلا action enforcement | خطر عند توسيع APIs؛ ليس exploit مثبتًا في القراءات الحالية | role/action/branch matrix واختبارات deny-by-default |
| SEC-06 / P1 | لا refresh/revocation/logout/session records | token مسروق قد يعمل حتى انتهاء 15m؛ تعطيل User يمنعه في الطلب التالي | session/recovery policy؛ refresh ليس شرطًا آليًا لكل MVP |
| SEC-07 / P0 تشغيل trial | TRIAL دون تاريخ انتهاء؛ الحارس يقبله | التجربة لا تنتهي تلقائيًا؛ فقد تحكم تجاري | trial lifecycle ومواعيد/تحويل/تعليق معتمد |
| SEC-08 / P1 | bootstrap بلا security headers أو proxy policy أو audit logging | readiness gap؛ لا exploit مثبت؛ قد توجد ضوابط خارجية غير مفحوصة | deployment threat model وضوابط متناسبة |

لا `enableCors()`؛ هذا غياب تفعيل cross-origin وليس إعدادًا متساهلًا. لا cookie auth حاليًا، فلا يُنسب CSRF cookie flaw غير مثبت. لا dependency/CVE scan جديد؛ أي ذكر سابق للثغرات في discovery لا يساوي نتيجة حديثة. لا يُفترض أمان Git history من `.gitignore` وحده.

### ما يحتاج تحققًا إضافيًا مع تفويض منفصل

اختبارات PostgreSQL مع tenant A/B، FK violations، real JWT HTTP suites، تعليق المستخدم والعضوية أثناء الطلب، حدود branch عند تنفيذها، backup restore، production headers/TLS/firewall/DB permissions، secret rotation، dependency assessment حديث دون تحديث تلقائي، ومراقبة محاولات الدخول. لا RLS أو tenant auto-scoping مثبت؛ لا claim بعزل كامل شامل المنتج أو security certification.

## 11. الاختبارات والجودة — نتائج هذه المهمة

| الفحص | التنفيذ الفعلي والنتيجة | حدود الإثبات |
|---|---|---|
| Backend isolated Jest | 9 suites و54 tests ناجحة؛ استبعاد PrismaService وauth.http وgyms.http | mock-based unit/component logic؛ لا PostgreSQL أو HTTP listener |
| Backend TypeScript | `node_modules/.bin/tsc.cmd -p tsconfig.build.json --noEmit --incremental false`؛ exit 0 | compile/type check دون إخراج build أو اختبارات |
| Frontend TypeScript | `node_modules/.bin/tsc.cmd -p tsconfig.app.json --noEmit --incremental false`؛ exit 0 | ليس ng build أو template/runtime/a11y check |
| Backend lint | `node_modules/.bin/eslint.cmd "{src,apps,libs,test}/**/*.ts" --no-fix`؛ exit 0؛ 0 errors، warning واحد | main.ts:16 no-floating-promises على bootstrap؛ لم يُصلح |
| HTTP specs | فُحص source فقط؛ لم تُنفذ | Nest/Supertest مع Prisma mocks؛ ليست PostgreSQL integration |
| PrismaService spec | لم تُنفذ | constructor يحتاج DATABASE_URL؛ لا حاجة لتحميل بيئة حقيقية للتقييم |
| Backend E2E | لم يُنفذ | AppModule يستدعي DB lifecycle؛ starter GET / expectation لا يطابق controllers المسجلة |
| Frontend Karma | لم يُنفذ | app.spec يحوي اختبارين starter؛ لا user journey |
| Production builds | لم تُنفذ | nest build قد يمسح dist؛ ng build يولد artifacts خارج التقارير المصرح بها |
| Coverage | لم تُجمع | لا نسبة coverage مدعاة ولا حد قبول موجود مثبت |
| Dependency scan/load/active security tests | لم تُنفذ | لا CVE أو performance result جديد |

راجع أمر Jest الدقيق وحدود mocks في ملحق التحقق أدناه. لا failures runtime مرصودة في الاختبارات المنفذة. E2E starter تعارض **ثابت في المصدر** وليس نتيجة تشغيل فاشلة. `npm run lint` يتضمن `--fix`؛ لذلك لم يُستخدم.

الاختبارات الحالية تغطي normalization وduplicate handling ورفض passwords طويلة وحالات login، وJWT strategy/guard، وgym-context validation والمستخدم غير المصرح وكل GymRole، والـcontroller/decorator mapping. لا اختبار DB transaction rollback حقيقي أو FK حقيقي أو subscription/payment business rules. لا CI workflow مثبت في المستودع.

## 12. البنية التحتية والتشغيل

| العنصر | الموجود | حالة التحقق |
|---|---|---|
| Docker Compose DB | PostgreSQL 17-alpine، volume دائم، pg_isready healthcheck، port 5433 | CONFIGURED؛ التشغيل غير متحقق منه |
| Backend/frontend containers | لا Dockerfiles أو app services في Compose | NOT CONFIGURED |
| Config | ConfigModule يحمل `.env`؛ API PORT افتراضي 3000 | source فقط؛ القيم لم تُقرأ |
| Runtime DB | DATABASE_URL مطلوب في PrismaService | الاتصال/المضيف الفعلي غير متحقق منه |
| Migration DB | DIRECT_URL في [prisma7.config.ts](../apps/backend/prisma7.config.ts) | إعداد مصدر؛ لم يُنفذ CLI |
| JWT | JWT_ACCESS_SECRET مطلوب | لا secret store أو rotation verified |
| Admin seed | SUPER_ADMIN_PASSWORD مطلوب | script موجود؛ admin account الفعلي غير متحقق منه |
| DB container env | POSTGRES_USER/PASSWORD/DB placeholders في example | لا credential values في التقرير |
| Prisma command discovery | filename `prisma7.config.ts` غير افتراضي؛ لا package scripts للتوليد/المهاجرة | يجب توثيق explicit config عند التشغيل اللاحق؛ لم يُجرب |
| start:prod | `node dist/main` في package | artifacts الحالية تتضمن `dist/src/main.js`؛ اختلاف مسار محتمل يجب التحقق منه قبل نشر، دون تشغيل |
| CI/CD | لا repository workflow مثبت | NOT CONFIGURED ضمن المصدر |
| External services | لا email/SMS/payment provider/error tracking integration في app | NOT CONFIGURED؛ ليس AUTHENTICATION REQUIRED |

وجود badges وروابط Nest للـCI/hosting في README ليس إعداد CI أو اشتراك استضافة خاصًا بـGymFlow. بيانات PORT/URLs/secrets لم تُعرض ولم تُغير.

### Production readiness checklist

| البند | الحالة | الشرط العملي للإطلاق |
|---|---|---|
| auth الأساسي وtenant read | جاهز جزئيًا | end-to-end وDB validation وضوابط abuse |
| role/branch permissions | غير جاهز | policy منفذة قبل writes |
| وظائف النادي الأساسية | غير جاهز | member/plan/subscription/attendance workflows |
| frontend usable | غير جاهز | Arabic/English وRTL وصفحات متصلة |
| SaaS trial/billing | غير جاهز | lifecycle وفصل فواتير المنصة عن تحصيل النادي |
| DB schema source | جاهز جزئيًا | migrations تجريبية مع rollback/recovery plan |
| production DB/hosting/domain/HTTPS | غير متحقق منه | إثبات بيئة وتشغيل معتمد |
| backup/restore | غير جاهز من حيث repository procedures | restore drill وRPO/RTO ومسوؤل تشغيل |
| logging/monitoring/alerting/error tracking | غير جاهز في التطبيق | health endpoint وسجلات آمنة وتنبيهات قابلة للتصرف |
| performance/scalability | غير متحقق منه | قياس أحجام واقعية وquery plans وpooling |
| CI/CD/deployment | غير جاهز | repeatable build/test/migrate/deploy وخطة recovery |
| privacy/retention/support | غير جاهز كإجراءات موثقة | قرارات وسياسات ومراجعة متخصصة مناسبة للسوق |

حالة «غير جاهز» هنا تخص المتطلبات والأدلة الموجودة في المستودع؛ لا تنفي وجود إجراءات لدى صاحب المشروع خارجه. لا توجد بنود إنتاج مصنفة «جاهز» دون دليل.

## 13. المخاطر والديون التقنية

| ID | الوصف المؤكد/الاحتمال | الأثر التجاري | الأثر التقني | الأولوية/الإجراء المقترح |
|---|---|---|---|---|
| TECH-01 | schema أغنى من التنفيذ | بيع وعود لا يستطيع النظام الوفاء بها | غياب services/APIs/UI | P0: اعتماد scope واقعي ومصفوفة إنجاز |
| TECH-02 | لا RBAC/branch policies لعمليات الأعمال | مخاطر وصول غير مناسب بعد التوسع | writes جديدة قد تنسى scope | P0: policy + negative tests قبل expose |
| TECH-03 | لا real DB verification | فشل onboarding/data integrity محتمل | migrations/transactions غير مختبرة حقيقيًا | P0: isolated DB checks لاحقًا |
| TECH-04 | غياب subscription/payment invariants | أخطاء أرصدة أو صلاحية دخول | لا state machines/checks/idempotency | P1: قواعد معتمدة واختبارات مالية |
| TECH-05 | build artifacts متتبعة ومسار start محتمل التعارض | تعطل deployment | source/artifacts drift | P1: توحيد build/runtime بعد موافقة |
| TECH-06 | starter E2E لا يعكس AppModule | ثقة زائفة في جودة المنتج | route expectation غير صالح | P1: suite أعمال مع DB معزولة |
| TECH-07 | no monitoring/restore evidence | فقد ثقة ووقت توقف | تشخيص/استعادة غير مضمونين | P0 قبل pilot ببيانات حقيقية |
| TECH-08 | global User مطلوب لكل Member | intake قد يصبح معقدًا | فصل credentials عن customer identity غير محسوم | P1: قرار منتج قبل member APIs |
| TECH-09 | status check وread منفصلان | استجابة محدودة بعد revocation متزامن محتملة | consistency window غير مقاسة | P1: تحديد semantics خصوصًا قبل writes |
| TECH-10 | frontend غير مبني للأعمال | لا عميل يستطيع إدارة يومه | كل integration/form/state متبقٍ | P0: أول vertical slice قبل التوسع |

المخاطر التجارية والتسعير والتشغيل مفصلة في [تقرير الأعمال](GYMFLOW_BUSINESS_REPORT.md). معالجة أي security patch أو dependency/CI/config change تحتاج موافقة منفصلة، ولا يوجد push/deploy تلقائي.

## 14. ملحق التحقق وإمكانية إعادة المراجعة

التحقق المعتمد يفصل بين source evidence وexecution: API inventory من controller registration، data inventory من schema وSQL، نتائج النجاح من checks المنفذة فقط. لا استنتاج لتطبيق migrations من generated client أو dist. الروابط في هذه الحزمة نسبية إلى ملفات المستودع لتبقى قابلة للتنقل.

أمر الاختبارات من `apps/backend/`: `node_modules/.bin/jest.cmd --runInBand --no-cache --testPathIgnorePatterns prisma.service.spec.ts http.spec.ts`. النتيجة: 9/9 suites و54/54 tests ناجحة، دون snapshots أو coverage، بزمن 9.218 ثانية في سجل QA. Node المستخدم `v20.20.0`. محاولة أولى لصياغة ignore regex توقفت عند shell parsing قبل تشغيل Jest؛ أعيدت بالأمر الصحيح أعلاه. `npm --version` تعذر بسبب sandbox EPERM عند مسار المستخدم، وليس test failure للمشروع؛ استُخدمت executables المحلية دون تثبيت.

تم تفويض مراجعة أمنية read-only ومراجعة QA دون تغيير الملفات؛ كلاهما يستخدم صلاحيات الجلسة نفسها، وليس sandbox مستقلًا. القرار النهائي قائم على الأدلة المجمعة، لا على عدد المراجعين.

فحص التسليم: جميع الروابط المحلية في التقارير الأربعة تشير إلى ملفات موجودة، وcode fences متوازنة. هذه سلامة نصية وليست Mermaid rendering أو visual review. مقارنة SHA-256 شملت 448 ملفًا متتبعًا سابقًا في Git ولم تجد تغييرًا أو ملفًا مفقودًا؛ `git status --short` أظهر التقارير الأربعة الجديدة وحدها. لم تُحفظ ملفات تحقق إضافية خارج التقارير المطلوبة. لا يثبت ذلك حالة ملفات ignored أو خدمات خارج المستودع.

**قرار الإطلاق المقترح:** لا إطلاق تجاري عام الآن. إكمال vertical slice لموظف استقبال ومالك، ثم التحقق من العزل والبيانات والاستعادة، ثم pilot محدود بمعايير قبول منشورة. لا تواريخ أو تكلفة تطوير مدعاة.
