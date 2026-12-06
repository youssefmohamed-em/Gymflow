# Business Analysis

## المشكلة والقيمة المقترحة

تصميم البيانات يوحي بمنتج يجمع إدارة عضوية الموظف في Gym، وفروع النادي، وأعضاء النادي وخطط اشتراكاتهم ومدفوعاتهم داخل tenant boundaries. الفائدة المحتملة هي تقليل تشتت السجلات وتنظيم الوصول عبر Gyms وفروع؛ **هذه value proposition مستنتجة** من schema، وليست دراسة سوق أو وعدًا تعاقديًا مثبتًا. لا توجد PRD أو business specification معتمدة في الملفات المفحوصة؛ README الحالي Nest starter. [README.md:24](D:/GymFlow/apps/backend/README.md:24)، [prisma/schema.prisma:101](D:/GymFlow/apps/backend/prisma/schema.prisma:101).

## Target customers وحدود ما نعرفه

العميل المحتمل المستنتج من التصميم هو مشغّل Gym أو جهة تدير عدة فروع، بينما staff وMembers مستخدمون محتملون للنظام. دعم أكثر من Gym عبر memberships يجعل استخدامًا متعدد النوادي ممكنًا بنيويًا، لكنه لا يثبت أن chains أو franchises شريحة سوق معتمدة. لا دليل على سوق جغرافي أو حجم نادٍ أو قناة بيع أو payer persona متفق عليها. من يدفع للمنصة، وما الفرق بين buyer وend user، يحتاج قرار Product Owner.

## أنواع المستخدمين والكيانات — التعريفات

User هو الهوية العامة؛ PlatformRole يميّز USER وSUPER_ADMIN. GymMembership يمثل **الموظف/المشغّل** وعلاقته بالنادي ودوره، بينما Member يمثل **عميل النادي** وعلاقته بالنادي. نفس User يمكن تمثيله في الجدولين دون قيد يمنع ذلك؛ لا سياسة أعمال موثقة تقرر متى يُسمح به. العلاقة staff فريدة لكل user/gym، فتخزن role واحدة لكل GymMembership. [prisma/schema.prisma:82](D:/GymFlow/apps/backend/prisma/schema.prisma:82)، [prisma/schema.prisma:120](D:/GymFlow/apps/backend/prisma/schema.prisma:120)، [prisma/schema.prisma:185](D:/GymFlow/apps/backend/prisma/schema.prisma:185).

## المتطلبات والأدلة والحالة

| المجال | المتطلب المؤكد/نوع الدليل | السلوك المنفذ | الجزء غير المثبت |
|---|---|---|---|
| الحساب والـGym الأول | قاعدة behavior مؤكدة بالكود | signup ينشئ User + TRIAL Gym + ACTIVE OWNER | existing user لا يستطيع إنشاء Gym إضافي عبر route موجود؛ onboarding/approval تجاري غير محدد |
| SaaS tenancy | shared-schema tenant design مؤكد؛ business SaaS inference | scoped gym membership read | تسعير المنصة، trial clock، quotas، billing/tax/SLA غير موثقة |
| Platform administration | SUPER_ADMIN enum + seed | bootstrap حساب platform role | إدارة Gyms/تعليقها/رؤية بياناتها وsupport access غير منفذ |
| Gym ownership | OWNER assignment عند signup | بيانات ownership كـmembership role | transfer ownership، أكثر من OWNER، حد أدنى Owner، سلطات الحذف غير محددة |
| الفروع | Branch/StaffBranchAccess design | علاقات وقيود tenant في schema | CRUD، branch switching، access guard غير منفذ |
| staff | خمسة roles وحالات INVITED/ACTIVE/SUSPENDED | signup يخلق OWNER؛ lists تقرأ أي membership | invite/accept/revoke/assign roles غير منفذ؛ لا صلاحيات عمل معتمدة |
| الأعضاء | Member identity/status design | schema فقط | intake/profile/search/deactivation/member portal غير منفذ |
| الخطط | price/durationDays/accessType/isActive | schema فقط | pricing rules، currency، editing، eligibility غير محددة |
| الاشتراكات | status/dates/accessType snapshot design | schema فقط | purchase/renew/expiry/freeze/overlap/proration غير منفذ |
| Attendance وQR | مطلوب فحصهما في brief؛ لا implementation evidence | لا behavior ولا Model | check-in semantics، replay/expiry/offline/duplicate rules تحتاج قرارًا |
| المدفوعات | Payment/enum design | schema فقط | collection/refund/provider/webhook/reconciliation غير منفذ |

هذه المجالات ليست PLANNED رسميًا لمجرد أنها ذكرت في طلب التحليل؛ ما له schema فقط PARTIALLY IMPLEMENTED، وما لا يوجد له تنفيذ NOT IMPLEMENTED. لا توجد تسوية بين الحاجة المرغوبة والscope المعتمد دون موافقتك.

## القواعد الحالية المؤكدة

- email وgym slug لا يتكرران في المسار الحالي؛ service ينظف email/slug إلى lowercase، وnames إلى trimmed values. DTO validation يسبق ذلك؛ uppercase slug أو whitespace غير المطابق قد يُرفض قبل normalization. [src/auth/auth.service.ts:41](D:/GymFlow/apps/backend/src/auth/auth.service.ts:41)، [src/auth/dto/register.dto.ts:45](D:/GymFlow/apps/backend/src/auth/dto/register.dto.ts:45).
- كلمة المرور على register حدها الأدنى 8 characters بالـDTO، وحدها الأعلى 72 UTF-8 bytes بالـservice؛ seed له قواعد مختلفة موضحة في security. [src/auth/dto/register.dto.ts:28](D:/GymFlow/apps/backend/src/auth/dto/register.dto.ts:28)، [src/auth/auth.service.ts:253](D:/GymFlow/apps/backend/src/auth/auth.service.ts:253).
- User ACTIVE شرط protected access؛ membership ACTIVE وGym TRIAL/ACTIVE شرط current gym، وليس شرط list mine. [src/auth/strategies/jwt.strategy.ts:61](D:/GymFlow/apps/backend/src/auth/strategies/jwt.strategy.ts:61)، [src/gyms/gyms.service.ts:59](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:59).
- reserved admin email مرفوض في public registration؛ SUPER_ADMIN لا يُعفى من gym membership. [src/auth/auth.service.ts:54](D:/GymFlow/apps/backend/src/auth/auth.service.ts:54)، [src/gyms/gyms.http.spec.ts:101](D:/GymFlow/apps/backend/src/gyms/gyms.http.spec.ts:101).
- قواعد branch access/subscription/payment transitions ليست منفذة. enum يحدد vocabulary، لا legal transitions أو policy.

## فصل إيرادات المنصة عن إيرادات النادي

MembershipPlan.price وPayment.amount يتعلقان بخدمات النادي لأعضائه. لا Model لفاتورة GymFlow SaaS أو اشتراك Gym المدفوع في المنصة، ولا دليل على pricing tiers أو charge per branch/member. Payment.currency افتراضيه EGP في schema، وهذا لا يقرر دعم عملة واحدة ولا payment gateway ولا سياسة صرف. [prisma/schema.prisma:206](D:/GymFlow/apps/backend/prisma/schema.prisma:206)، [prisma/schema.prisma:278](D:/GymFlow/apps/backend/prisma/schema.prisma:278).
