# Roles & Permissions — enforced behavior

مصادر الأدوار: [prisma/schema.prisma:11](D:/GymFlow/apps/backend/prisma/schema.prisma:11) و[prisma/schema.prisma:17](D:/GymFlow/apps/backend/prisma/schema.prisma:17). لا يوجد RolesGuard أو permission decorator أو branch-policy guard في registered application paths. يجب ألا تُقرأ أسماء roles بوصفها capabilities منفذة.

## مصفوفة الوصول الفعلي

| هوية/role | Public register/login | GET /gyms/mine | GET /gyms/current | Gym/staff/branch/member/payment management |
|---|---|---|---|---|
| Anonymous | routes عامة؛ DTO/credentials rules تنطبق | 401 | 401 قبل membership | لا endpoint منفذ |
| ACTIVE USER دون staff membership، بما فيه Member-only | login مع credentials صحيحة | قائمة memberships، وقد تكون [] | 403 إذا Gym موجود دون عضوية، 404 إن لم يوجد | لا endpoint منفذ |
| ACTIVE SUPER_ADMIN | login؛ لا ينشأ عبر signup | memberships الخاصة به فقط | نفس شرط membership؛ **لا bypass** | لا admin API منفذ |
| Gym OWNER | كأي User؛ role ليست مطلوبة للـpublic routes | memberships الخاصة بالمستخدم | مسموح بشرط membership ACTIVE وGym TRIAL/ACTIVE | لا صلاحيات write منفذة |
| Gym ADMIN | نفسه | نفسه | نفس شروط OWNER، بلا امتياز إضافي | غير منفذ |
| Gym MANAGER | نفسه | نفسه | نفس شروط OWNER | غير منفذ |
| Gym TRAINER | نفسه | نفسه | نفس شروط OWNER | غير منفذ |
| Gym RECEPTIONIST | نفسه | نفسه | نفس شروط OWNER | غير منفذ |
| INACTIVE User | login يرفض؛ protected JWT validation يرفض | 401 | 401 | غير منفذ |
| INVITED/SUSPENDED staff membership مع User ACTIVE | login لا يتحقق من membership | تظهر في القائمة | 403 | لا accept/reactivate workflow |

المصفوفة تصف routes الموجودة فقط؛ عدم وجود endpoint لا يثبت سياسة منع نهائية للميزة المستقبلية. الأدلة: [src/gyms/gyms.controller.ts:8](D:/GymFlow/apps/backend/src/gyms/gyms.controller.ts:8)، [src/gyms/gyms.service.ts:17](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:17)، [src/gyms/gyms.service.ts:36](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:36)، [src/gyms/guards/gym-context.guard.spec.ts:67](D:/GymFlow/apps/backend/src/gyms/guards/gym-context.guard.spec.ts:67).

## Gym boundary

userId يأتي من DB-authenticated request.user؛ X-Gym-Id يختار Gym فقط ولا يمنح access. compound unique lookup يستخدم الزوج userId/gymId. role تُنسخ إلى frozen context لكنها لا تُستخدم لتمييز صلاحيات routes الحالية. استبدال query/body identity لا يغير المستخدم المصرح. [src/gyms/guards/gym-context.guard.ts:15](D:/GymFlow/apps/backend/src/gyms/guards/gym-context.guard.ts:15)، [src/gyms/gyms.service.ts:37](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:37).

## Branch boundary

StaffBranchAccess يربط GymMembership بBranch داخل Gym نفسه عبر composite FKs. MemberBranchAccess يربط subscription بفروع نفس Gym. **لا branch header أو selected-branch state أو runtime guard أو API يستخدمها**. لا دليل أن OWNER/ADMIN يحصلان على كل الفروع تلقائيًا. SINGLE/ALL/SELECTED_BRANCHES أسماء policy في schema لا enforcement. [prisma/schema.prisma:169](D:/GymFlow/apps/backend/prisma/schema.prisma:169)، [prisma/schema.prisma:262](D:/GymFlow/apps/backend/prisma/schema.prisma:262).

## القرارات والفجوات

تحتاج موافقة Product Owner: per-operation role permissions، access للمالك وSuper Admin، branch scope، نقل الملكية، suspended member visibility، staff invitation authority، وpermission auditing. فنيًا ينبغي enforcement على السيرفر وعلى كل route مستقبلية، وDB-backed tests. لا تُضف bypass أو صلاحيات تلقائية انطلاقًا من أسماء roles.
