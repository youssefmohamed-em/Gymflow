# Feature Implementation Matrix

IMPLEMENTED هنا يعني وجود code path مسجل؛ لا deployment/runtime attestation. PARTIALLY IMPLEMENTED يوضح ما إذا كان المتاح schema-only. PLANNED لا يُستعمل دون roadmap معتمدة.

| Feature | Status | Evidence | Missing Work | Dependencies |
|---|---|---|---|---|
| User + Gym owner signup | IMPLEMENTED | [src/auth/auth.service.ts:39](D:/GymFlow/apps/backend/src/auth/auth.service.ts:39) | email verification/idempotent recovery ليست جزءًا منفذًا | DTO/DB/JWT/config |
| Password login + access JWT | IMPLEMENTED | [src/auth/auth.service.ts:169](D:/GymFlow/apps/backend/src/auth/auth.service.ts:169) | refresh/logout/revocation منفصلة | bcrypt/JWT/user status |
| Read own Gym memberships | IMPLEMENTED | [src/gyms/gyms.service.ts:17](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:17) | pagination/filter policy | JWT/DB |
| Current Gym / stateless switching | IMPLEMENTED | [src/gyms/gyms.service.ts:36](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:36) | persistence of preference غير موجود ولا مثبت كمتطلب | ACTIVE membership/operational Gym |
| SUPER_ADMIN bootstrap | IMPLEMENTED | [prisma/seed.ts:18](D:/GymFlow/apps/backend/prisma/seed.ts:18) | execution/admin record NEEDS VERIFICATION | approved seed/test DB/secret |
| Platform Gym administration | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:11](D:/GymFlow/apps/backend/prisma/schema.prisma:11)؛ enum/seed فقط | admin routes/policy/audit | product admin policy |
| Gym update/status/ownership management | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:101](D:/GymFlow/apps/backend/prisma/schema.prisma:101) | APIs/services/ownership rules | role matrix |
| Role-specific permission enforcement | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:17](D:/GymFlow/apps/backend/prisma/schema.prisma:17)، [src/gyms/gyms.service.ts:59](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:59) | roles stored but no operation RBAC | approved permission table |
| Staff invite/accept/suspend/roles | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:120](D:/GymFlow/apps/backend/prisma/schema.prisma:120) | full workflow/tokens/routes | identity/RBAC/mail policy |
| Branch CRUD/switching | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:145](D:/GymFlow/apps/backend/prisma/schema.prisma:145) | APIs/context/validation | Gym/RBAC |
| Staff branch access enforcement | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:169](D:/GymFlow/apps/backend/prisma/schema.prisma:169) | branch guard/services/tests | branches/role policy |
| Member registration/profile/lifecycle | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:185](D:/GymFlow/apps/backend/prisma/schema.prisma:185) | Member API/business lifecycle | identity/Gym scope |
| Membership plans | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:206](D:/GymFlow/apps/backend/prisma/schema.prisma:206) | pricing/duration validation & CRUD | branch access rules |
| Member subscriptions/renewal | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:231](D:/GymFlow/apps/backend/prisma/schema.prisma:231) | dates/transitions/overlap/renewal APIs | Members/plans/business rules |
| Subscription branch enforcement | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:262](D:/GymFlow/apps/backend/prisma/schema.prisma:262) | SINGLE/ALL/SELECTED validation & runtime | plans/subscriptions/branches |
| Payment records / refund lifecycle | PARTIALLY IMPLEMENTED | [prisma/schema.prisma:278](D:/GymFlow/apps/backend/prisma/schema.prisma:278) | recording/settlement/refund/idempotency APIs | subscription rules/roles |
| Online payment integration/webhooks | NOT IMPLEMENTED | no registered module or integration | provider contract/security/reconciliation | product/payment decisions |
| Attendance/check-in | NOT IMPLEMENTED | schema + module inventory | model/event rules/API | active entitlement/branches |
| QR attendance | NOT IMPLEMENTED | no QR/check-in entities or routes | token lifecycle/replay/privacy | attendance model |
| SaaS platform billing/trial expiry | NOT IMPLEMENTED | GymStatus only؛ no billing model | pricing/tenant subscription/trial clock | commercial decisions |
| Dedicated health/readiness endpoint | NOT IMPLEMENTED | [src/app.module.ts:7](D:/GymFlow/apps/backend/src/app.module.ts:7) | starter route not registered | operations requirements |
| Persisted schema migrations applied | NEEDS VERIFICATION | two SQL migration files | actual DB migration state | authorized disposable DB |
| Tests passing / measured coverage | NEEDS VERIFICATION | 12 source suites + starter e2e | execution/coverage evidence | isolated environment/test plan |
| Production deployment/backups/CI | NEEDS VERIFICATION | local Compose + empty infra observed | delivery/monitoring/restore evidence | hosting choices |

لا توجد صفوف PLANNED لأن الملفات الحالية لا توفر roadmap أعمال معتمدة. التوصيات في recommended-roadmap.md مقترحات تنتظر المراجعة.
