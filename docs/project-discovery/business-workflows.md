# Business Workflows — actual vs missing

لكل رحلة عشرة عناصر. في الميزات الغائبة، نذكر أن sequence/contract غير موجود بدل اختراع endpoints أو transitions. Business goals المستقبلية مواضيع مطلوبة في brief، وليست specification معتمدة. [API inventory](api-inventory.md) هو مرجع DTO/projections/errors التفصيلي.

## WF-01 — إنشاء Owner ونادٍ أول

**Status: IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | تسجيل User جديد مع Gym وملكية staff؛ ليس تسجيل Member رياضي فقط. |
| Actors | زائر جديد، AuthController/AuthService، Prisma وJWT. |
| Preconditions | DTO صالح؛ email/slug غير مكررين؛ ليس البريد المحجوز؛ config وDB متاحان. |
| Steps | DTO validation → trim/normalize → uniqueness checks → bcrypt12 → transaction تنشئ User/Gym/OWNER membership → commit → JWT signing → safe response. |
| Endpoints | POST /auth/register، explicit 201. |
| Database changes | User ACTIVE/USER، Gym TRIAL، GymMembership ACTIVE/OWNER وjoinedAt؛ لا Branch أو Member أو Subscription. |
| Authorization | Public؛ caller لا يختار role/platformRole؛ DTO extra properties مرفوضة. |
| Expected outcomes | user/gym/accessToken دون passwordHash؛ لا branch context أو active subscription. |
| Failure scenarios | 400 validation/trimmed empty/72-byte limit؛ 409 duplicates/reserved email/P2002؛ rollback داخل transaction؛ JWT failure بعد commit قد يترك records منشأة. |
| Missing implementation | email verification/recovery/idempotency ومسار existing user لإنشاء Gym آخر غير منفذة أو غير محددة. [src/auth/auth.service.ts:39](D:/GymFlow/apps/backend/src/auth/auth.service.ts:39) |

## WF-02 — Login وفتح Gym

**Status: IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | إثبات الهوية والوصول إلى Gym مصرح للمستخدم. |
| Actors | User لديه credentials صحيحة؛ قد يكون OWNER أو staff role آخر. |
| Preconditions | User ACTIVE؛ ولـcurrent: membership ACTIVE وGym TRIAL/ACTIVE. |
| Steps | POST login ومقارنة bcrypt → JWT → GET mine لاختيار Gym → GET current مع X-Gym-Id → تحقق الهوية والعضوية → response. |
| Endpoints | POST /auth/login؛ GET /gyms/mine؛ GET /gyms/current. |
| Database changes | لا writes؛ قراءات User/GymMembership/Gym فقط. |
| Authorization | login Public؛ gym reads protected؛ لا تمييز خاص بين الأدوار الخمسة ولا SUPER_ADMIN bypass. |
| Expected outcomes | login يعيد token/user؛ current يعيد gym/membership. نجاح login وحده لا يثبت أهلية دخول Gym. |
| Failure scenarios | 400 DTO/header؛ 401 credentials/JWT/user؛ 403 membership/Gym state؛ 404 missing Gym. |
| Missing implementation | refresh/logout/revocation وbranch authorization غير منفذة. [src/auth/auth.service.ts:169](D:/GymFlow/apps/backend/src/auth/auth.service.ts:169)، [src/gyms/gyms.service.ts:36](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:36) |

## WF-03 — التبديل بين Gyms

**Status: IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | قراءة سياق Gym آخر مصرح دون إصدار JWT جديد. |
| Actors | User ACTIVE لديه memberships متعددة موجودة بالفعل. |
| Preconditions | target ID يطابق CUID؛ membership ACTIVE؛ Gym TRIAL/ACTIVE. |
| Steps | اقرأ mine → أعد current بنفس JWT وX-Gym-Id مختلف → DB membership lookup جديد → context للنادي المختار. |
| Endpoints | GET /gyms/mine وGET /gyms/current؛ لا switch endpoint. |
| Database changes | لا حفظ current selection أو preference. |
| Authorization | التحقق في كل طلب؛ تبديل header وحده لا يمنح صلاحية. |
| Expected outcomes | يتغير context لهذا الطلب فقط؛ لا تغيير عضويات أو أدوار. |
| Failure scenarios | رفض nonmember/inactive/non-operational Gym أو header غير صالح. |
| Missing implementation | persisted preference إن أُريدت تحتاج قرارًا؛ لا route ينشئ membership ثانية. [src/gyms/gyms.http.spec.ts:84](D:/GymFlow/apps/backend/src/gyms/gyms.http.spec.ts:84) |

## WF-04 — Super Admin ينشئ أو يدير Gym

**Status: NOT IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | platform-level Gym management، كموضوع مطلوب تحليله لا specification معتمدة. |
| Actors | SUPER_ADMIN مرشح؛ نطاق grants/support access غير محدد. |
| Preconditions | يوجد role/seed؛ لا management capability أو policy منفذة. |
| Steps | لا sequence منفذة؛ يلزم تحديد create/approve/suspend/support workflow أولًا. |
| Endpoints | لا admin routes؛ public signup ليس admin management API. |
| Database changes | لا management writes منفذة؛ Gym status موجود في schema فقط. |
| Authorization | لا admin guard أو bypass؛ current ما زال يحتاج membership. |
| Expected outcomes | لا backend outcome لهذه العملية حاليًا؛ النتيجة التجارية تحتاج قرارًا. |
| Failure scenarios | لا error contract لعملية غير موجودة؛ لا نختلق responses. |
| Missing implementation | admin module/DTO/services/policy/audit/tests. [src/app.module.ts:7](D:/GymFlow/apps/backend/src/app.module.ts:7)، [prisma/schema.prisma:11](D:/GymFlow/apps/backend/prisma/schema.prisma:11) |

## WF-05 — Bootstrap حساب SUPER_ADMIN

**Status: IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | تهيئة حساب المنصة خارج public signup. |
| Actors | مشغّل مخول وseed script وDB؛ ليس مستخدم API. |
| Preconditions | موافقة DB write، وDATABASE_URL وSUPER_ADMIN_PASSWORD صالحان دون كشف قيمهما. |
| Steps | تحقق password nonempty/max72bytes → ابحث البريد المحجوز → existing admin: no-op؛ existing regular user: رفض؛ الغائب: bcrypt12/create ACTIVE SUPER_ADMIN → disconnect. |
| Endpoints | لا HTTP endpoint؛ prisma/seed.ts؛ لم يُنفذ. |
| Database changes | User جديد فقط عند الغياب؛ لا Gym أو GymMembership؛ لا promotion تلقائي. |
| Authorization | صلاحية تشغيل script/DB خارج API؛ public registration يمنع البريد المحجوز. |
| Expected outcomes | admin record أو no-op؛ وجوده الفعلي في DB غير متحقق. |
| Failure scenarios | missing/oversize password، existing non-admin، DB/config errors؛ seed لا يفرض min8 ذاته. |
| Missing implementation | تشغيل معتمد وadmin operational policy وmanagement APIs. [prisma/seed.ts:18](D:/GymFlow/apps/backend/prisma/seed.ts:18) |

## WF-06 — دعوة موظف وقبول الدعوة

**Status: PARTIALLY IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | ربط موظف بالنادي بدور وفروع؛ تفاصيل من يدعو غير معتمدة. |
| Actors | inviter وinvitee مرشحان؛ صلاحية الدعوة غير محددة. |
| Preconditions | GymMembership وحالة INVITED موجودان؛ لا invitation token model. |
| Steps | لا send/accept/reject/revoke sequence؛ mine يعرض العضوية وcurrent يرفضها ما لم تصبح ACTIVE. |
| Endpoints | لا invitation routes؛ mine/current يقرآن status فقط. |
| Database changes | schema يسمح INVITED وjoinedAt nullable؛ لا invitation handler يكتبها. |
| Authorization | لا invite/role-assignment policy منفذة. |
| Expected outcomes | لا دعوة مرسلة أو مقبولة عبر backend الحالي. |
| Failure scenarios | expiry/reinvite/existing-user semantics غير محددة؛ unique user/gym قيد قائم. |
| Missing implementation | token/expiry/recipient proof/notification/grants/audit/tests. [prisma/schema.prisma:120](D:/GymFlow/apps/backend/prisma/schema.prisma:120) |

## WF-07 — إدارة الفروع والتبديل بينها

**Status: PARTIALLY IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | اختيار فرع والعمل ضمن branch scope مصرح. |
| Actors | staff أو Member حسب الرحلة؛ policy تحتاج فصلًا. |
| Preconditions | Branch وaccess relation models موجودة؛ لا runtime branch context. |
| Steps | لا create/list/switch/authorize sequence منفذة. |
| Endpoints | لا branch APIs أو X-Branch-Id contract؛ لا نفترض header جديدًا. |
| Database changes | tenant-aware schema relations فقط؛ لا branch writes. |
| Authorization | لا branch guard؛ لا all-branches privilege تلقائي مثبت للأدوار. |
| Expected outcomes | لا branch switching behavior مسلّم. |
| Failure scenarios | inactive/missing/unauthorized branch outcomes ليست API contract محددًا. |
| Missing implementation | branch CRUD/context/grants/validation/policy/tests. [prisma/schema.prisma:145](D:/GymFlow/apps/backend/prisma/schema.prisma:145)، [prisma/schema.prisma:169](D:/GymFlow/apps/backend/prisma/schema.prisma:169) |

## WF-08 — تسجيل عضو النادي ودورة حياته

**Status: PARTIALLY IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | إدارة Member كعميل للنادي، منفصل عن staff Owner. |
| Actors | Member/staff مرشحان؛ desk registration مقابل self-service غير مقرر. |
| Preconditions | Member يربط User/Gym وله ACTIVE/INACTIVE. |
| Steps | لا intake/profile/list/deactivate sequence؛ public register لا ينشئ Member. |
| Endpoints | لا Member APIs. |
| Database changes | schema وunique user/gym فقط؛ لا workflow write. |
| Authorization | لا member portal أو staff operation policy منفذة. |
| Expected outcomes | لا member-specific registration عبر contract حالي. |
| Failure scenarios | existing-user/duplicate/identity/status semantics تحتاج قرارًا. |
| Missing implementation | identity reuse، onboarding، DTO/RBAC/privacy/lifecycle/tests. [prisma/schema.prisma:185](D:/GymFlow/apps/backend/prisma/schema.prisma:185) |

## WF-09 — إنشاء اشتراك عضو

**Status: PARTIALLY IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | منح entitlement وفق plan/date/branch policy؛ شروط الأعمال غير معتمدة. |
| Actors | Member وstaff مصرح؛ payer/approver غير محددين. |
| Preconditions | Member/Plan/Subscription models؛ لا eligibility أو payment prerequisite منفذ. |
| Steps | لا purchase/create/activate sequence؛ schema يخزن dates/status/accessType فقط. |
| Endpoints | لا subscription APIs. |
| Database changes | لا writes منفذة؛ design يربط Member/Plan بنفس Gym وstatus default PENDING. |
| Authorization | لا purchasing أو subscription branch enforcement. |
| Expected outcomes | لا active entitlement يمكن إنشاؤه من API اليوم؛ لا نفترض auto-activation. |
| Failure scenarios | dates/overlap/inactive-plan/branch/payment rules غير محسومة؛ لا CHECKs مخصصة. |
| Missing implementation | plan CRUD وpricing/validation/transaction/state machine/tests. [prisma/schema.prisma:206](D:/GymFlow/apps/backend/prisma/schema.prisma:206)، [prisma/schema.prisma:231](D:/GymFlow/apps/backend/prisma/schema.prisma:231) |

## WF-10 — تجديد أو تجميد أو انتهاء الاشتراك

**Status: PARTIALLY IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | استمرار أو إيقاف entitlement وفق contract لم يعتمد بعد. |
| Actors | Member/staff؛ scheduler محتمل لكنه غير موجود. |
| Preconditions | Subscription status/dates موجودة؛ transition policy غير منفذة. |
| Steps | لا renewal/freeze/cancel/expiry sequence؛ لا scheduler يغير الحالة تلقائيًا. |
| Endpoints | لا renew/cancel/suspend routes. |
| Database changes | لا transition writes؛ تمديد record أو إنشاء آخر قرار مفتوح. |
| Authorization | لا role/approval/refund linkage منفذ. |
| Expected outcomes | لا lifecycle automation مسلّم. |
| Failure scenarios | overlap/backdating/proration/remaining days/partial payment غير محددة. |
| Missing implementation | transition table وتوقيت وقواعد قبول وDB-backed tests. [prisma/schema.prisma:37](D:/GymFlow/apps/backend/prisma/schema.prisma:37)، [prisma/schema.prisma:231](D:/GymFlow/apps/backend/prisma/schema.prisma:231) |

## WF-11 — Attendance/check-in

**Status: NOT IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | إثبات حضور عضو بفرع؛ قواعد الجلسة أو اليوم غير موثقة. |
| Actors | Member/receptionist/system مرشحون. |
| Preconditions | لا Attendance entity أو entitlement evaluator جاهز. |
| Steps | لا check-in/check-out/deduplicate sequence. |
| Endpoints | لا attendance routes. |
| Database changes | لا Attendance table في schema/migrations. |
| Authorization | من يسجل ولأي فرع وبأي entitlement يحتاج قرارًا وتنفيذًا. |
| Expected outcomes | لا attendance record أو behavior مسلّم. |
| Failure scenarios | duplicate/inactive/expired/wrong-branch/timezone rules غير محددة. |
| Missing implementation | domain events/model/branch authorization/entitlement/time policy/tests. [src/app.module.ts:7](D:/GymFlow/apps/backend/src/app.module.ts:7) |

## WF-12 — QR Attendance

**Status: NOT IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | استخدام QR للحضور؛ المواصفة الأمنية ليست معتمدة. |
| Actors | Member وscanner وstaff مخول مرشحون. |
| Preconditions | attendance foundation وQR lifecycle غير موجودين. |
| Steps | لا issue/scan/verify/redeem sequence. |
| Endpoints | لا QR issue/verify routes. |
| Database changes | لا QR token/replay/event entities. |
| Authorization | QR ليس permission بذاته؛ لا policy منفذة. |
| Expected outcomes | لا QR check-in مسلّم. |
| Failure scenarios | replay/expiry/offline/shared screenshots/privacy rules غير محددة. |
| Missing implementation | threat model وtokens/expiry/replay controls/audit/tests بعد الموافقة، لا اختيارات ضمنية نيابة عن Product Owner. |

## WF-13 — Payment وSubscription status transitions

**Status: PARTIALLY IMPLEMENTED**

| البند | المثبت أو المفقود |
|---|---|
| Business goal | تحصيل/دفع/استرداد مرتبط باشتراك عضو، لا SaaS platform billing. |
| Actors | payer وreceiving staff، وprovider فقط إن اختير لاحقًا. |
| Preconditions | Payment يربط subscription/branch/receiver داخل Gym؛ لا provider integration. |
| Steps | لا record/initiate/settle/refund/webhook/reconcile sequence؛ enums ليست state machine. |
| Endpoints | لا payment routes أو webhooks. |
| Database changes | schema فقط: Decimal amount، currency default EGP، method/status وpaidAt اختياري. |
| Authorization | FKs تضمن Gym نفسه، لا ACTIVE receiver أو branch eligibility. |
| Expected outcomes | لا receipt/refund أو auto-activation للاشتراك مسلّم. |
| Failure scenarios | duplicate webhook/partial payment/currency/amount mismatch/provider failure غير معالجة. |
| Missing implementation | business rules/idempotency/balance-or-ledger design/provider contract/audit/transactions/tests. [prisma/schema.prisma:278](D:/GymFlow/apps/backend/prisma/schema.prisma:278) |
