# Known Gaps & Risks

هذه القائمة تفسر أثر الفجوات وتربطها بوثائق التفاصيل دون اعتبارها كلها vulnerabilities مثبتة.

| ID / أولوية التقييم | Gap / Evidence | الأثر | الإجراء المقترح، وليس المنفذ |
|---|---|---|---|
| GAP-01 / Blocking product | لا PRD/role-policy معتمدة؛ README starter | خطر تطوير سلوك مالي/صلاحيات غير مقصود | Product decisions قبل feature coding |
| GAP-02 / High delivery | Models للفروع/الأعضاء/المال دون APIs | لا full gym operations رغم غنى schema | تنفيذ مرحلي حسب dependencies |
| GAP-03 / High boundary | roles/branch grants لا enforce على عمليات مستقبلية | expansion قد يخلق cross-tenant/role exposure | shared policy design + DB integration tests |
| GAP-04 / High correctness | enums بلا state machine/check constraints | dates/amounts/transitions قد تصبح متناقضة عند إدخال writes | approve invariants؛ services/constraints لاحقًا |
| GAP-05 / Verification | migrations files فقط؛ لا DB introspection | schema source لا يثبت DB state | approved isolated DB validation |
| GAP-06 / Testing | stale GET / e2e؛ env-dependent Prisma spec | onboarding/test confidence غير مقاس | test plan وتحديث منفصل بعد الموافقة |
| GAP-07 / Security | historical dependency findings؛ no fixes approved | tooling supply-chain/network risks pending | separate compatibility-aware remediation |
| GAP-08 / Security observation | inactive-account distinction + Compose credential | معلومات حساب/خطر dev config مشروط | reviewed patch approval؛ لا values في docs |
| GAP-09 / Recovery | JWT signed بعد registration transaction commit | failure response قد يترك signup مكتملًا دون token | define recovery/idempotency؛ لا claim وقوعه فعليًا |
| GAP-10 / Operations | no health/audit/central logging/CI evidence | readiness/troubleshooting/compliance gaps | define minimal operational requirements |
| GAP-11 / Onboarding | nonstandard prisma7.config.ts؛ no package generate/migrate scripts | default command assumptions قد تفشل | explicit config documentation + approved verification |
| GAP-12 / Consistency | context check ثم response query منفصلان | state-change interval غير مختبر | clarify revocation semantics وtests خصوصًا قبل write APIs |

راجع [database](database-reference.md) للـinvariants غير المضمونة، [security-quality](security-quality.md) لمستوى الأدلة، و[roadmap](recommended-roadmap.md) للترتيب وقرارات الأعمال. لا يوجد production assessment أو ادعاء compromise.
