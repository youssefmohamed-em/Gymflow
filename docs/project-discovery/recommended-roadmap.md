# Recommended Roadmap & Product Decisions

## تقييم النضج

التقييم: early backend foundation/prototype بعمود Auth/tenant context عامل على مستوى source، وتصميم persistence أوسع من التطبيق. لا evidence كافٍ لاعتباره operational MVP أو production-ready. لا أرقام اكتمال تجارية أو مواعيد اختلقت لهذا المشروع.

## ترتيب تطوير مقترح — ينتظر الموافقة

| المرحلة | العمل المقترح | Dependency / بوابة القبول |
|---|---|---|
| R0 — قرار Scope | اعتماد MVP وtenant/role/branch boundaries وسياسة signup/admin | Product Owner؛ وثيقة permissions وacceptance criteria |
| R1 — تثبيت الأساس | approved test environment/config؛ فحص migrations؛ معالجة stale tests؛ plan للأمن والتوافق | no production؛ DB-backed tenant constraints/auth tests |
| R2 — التشغيل الإداري | Gym management/status ثم Branch CRUD وStaff invitations/roles/grants | R0/R1؛ every operation scoped/authorized/audited |
| R3 — الأعضاء والخطط | Member lifecycle وplan CRUD وvalidation | staff/branch policy؛ identity & privacy decisions |
| R4 — entitlement | subscription create/renew/cancel/freeze/expiry وbranch policy | approved lifecycle/invariants؛ date/currency/price decisions |
| R5 — payments | record/settle/refund/reconcile مع idempotency وaudit | financial model؛ provider إن اخترته؛ لا تفعيل تلقائي عند الدفع دون rule |
| R6 — attendance | check-in events والرفض/التكرار ثم QR lifecycle | entitlement + branch enforcement + replay/privacy rules |
| R7 — release readiness | health/monitoring/backups/restore/security gates/user docs | measured tests + approved security remediation + deployment review |

يمكن R1/security review أن يسيرا بالتوازي مع توضيح الأعمال، لكن لا تبدأ عمليات مالية أو grants قبل اعتماد policy. SaaS platform billing مشروع domain مختلف عن member payments، ولا يُضاف تلقائيًا إلى MVP.

## قرارات أعمال تحتاج إجابة منك

1. من العميل الدافع للمنصة؟ Gym مستقل أم chain؟ ما pricing/trial/limits؟
2. هل self-service owner signup هو المسار النهائي، أم Super Admin ينشئ Gyms؟ كيف ينشئ existing user Gym ثانيًا؟
3. ما صلاحيات SUPER_ADMIN؟ هل support/bypass مسموح، وبأي audit/consent؟
4. هل يُسمح بأكثر من OWNER أو نقل الملكية؟ من يغيّر roles ويمنح branch access؟
5. ما capabilities كل GymRole؟ وهل OWNER/ADMIN يصلان لكل الفروع أم يحتاجان grants؟
6. هل Member لديه login/portal؟ كيف نفرق staff signup عن member intake؟
7. هل الاشتراك يبدأ بالدفع أم بتاريخ مختار؟ overlap/renewal/early renewal/proration/freeze/cancellation/expiry rules؟
8. ماذا تعني SINGLE/ALL/SELECTED بدقة؟ هل تتغير حقوق الاشتراك إذا تغير plan/branch لاحقًا؟
9. العملة والتسعير/الخصومات/الضرائب/partial payments/refunds/provider/reconciliation؟
10. attendance مرة/يوم أم sessions؟ timezone، grace periods، QR expiry/replay/offline/خصوصية البيانات؟
11. ما سياسة حذف/احتفاظ بيانات العضو والمدفوعات؟ الخصوصية وسجل التدقيق؟
12. ما تعريف MVP acceptance ومقاييس الأداء والتوافر وآلية الاعتماد؟

## توصيات تقنية لا تستبدل قرارات الأعمال

central permission policies، compound tenant relations عند توسيع schema، write transactions/invariants، explicit DTO/response contracts، integration tests بقاعدة فعلية، logging/redaction، isolated scanner coverage وreproducible setup. تحتاج أي تغييرات تنفيذية خطة/diff وموافقة منفصلة؛ تدقيق الأمن السابق كذلك ما زال NEEDS APPROVAL.
