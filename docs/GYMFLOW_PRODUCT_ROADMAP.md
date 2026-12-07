# GymFlow — خارطة طريق المنتج والإطلاق

تاريخ التقييم: 6 ديسمبر 2026، القاهرة. جميع الأعمال هنا **مقترحات غير منفذة وغير معتمدة تلقائيًا**. هذه المهمة تحليل وتوثيق فقط؛ لا source patches أو dependency/config/schema updates أو deploy.

المراجع: [التقرير التقني](GYMFLOW_COMPLETE_PROJECT_REPORT.md)، [تقرير الأعمال](GYMFLOW_BUSINESS_REPORT.md)، [مصفوفة المزايا](GYMFLOW_FEATURE_STATUS_MATRIX.md).

## 1. نقطة البداية والأولويات

الموجود: signup/login، JWT، own gym list/current gym، data model للنوادي والفروع والموظفين والأعضاء والخطط والاشتراكات والمدفوعات، واختبارات معزولة. الغائب: واجهة أعمال وكل مسارات التشغيل اليومية وSaaS billing والتشغيل الإنتاجي المثبت.

| الأولوية | معناها | أمثلة |
|---|---|---|
| P0 | يمنع pilot ببيانات حقيقية أو تعريض النظام للعامة | صلاحيات وعزل، core workflow، backup/restore، deployment قابل للتكرار |
| P1 | مطلوب لاكتمال pilot أو إطلاق تجاري حسب scope | التجديد والتحصيل والتقارير الأساسية وArabic UX ودعم |
| P2 | يؤجل حتى دليل حاجة أو نطاق معتمد | QR، تحليلات موسعة، member portal، Enterprise integrations |

لا تقديرات تواريخ أو effort: لا فريق أو capacity أو scope معتمد أو throughput موثوق. الفترات لا يمكن استنتاجها من عدد Models أو endpoints.

## 2. قرارات المنتج السابقة للتنفيذ

| القرار المطلوب | سبب الحسم | المخرج القابل للمراجعة |
|---|---|---|
| الشريحة الأولى والمهام الحرجة | منع التوسع قبل إثبات القيمة | brief وpilot scope وقياسات نجاح |
| Role/action/branch matrix | roles الحالية أسماء دون business permissions | جدول allow/deny لكل عملية وبيانات |
| Member identity | Member يحتاج User حاليًا | سياسة إنشاء هوية/credentials وemail/phone uniqueness |
| الخطط والاشتراكات | enums لا تحدد القواعد | بدء/انتهاء/تجديد/تجميد/تداخل/فروع وsnapshots |
| المدفوعات | لا قواعد paid/refund/partial | تحصيل/تسوية/رد/إيصال/idempotency ومسؤوليات |
| SaaS trial/billing | TRIAL بلا نهاية | مدة وتجديد/grace/suspension/cancel/export |
| تشغيل وخصوصية | recovery/support غير مثبتين | مالكو العمليات وRPO/RTO وretention ومراجعة متخصصة |

اعتماد هذه المخرجات لا يمنح تلقائيًا إذن patch أمني أو تحديث حزم أو CI أو production. يلزم عرض exact change واختبار compatibility/root cause وموافقة منفصلة بحسب التعليمات.

## 3. Phase 1 — الأمن والعوائق الحرجة

**الأهداف:** حماية حدود الهوية والنادي ووضع أساس موثوق قبل توسيع APIs.

**المزايا والأعمال المقترحة:** مراجعة threat model؛ اعتماد role/action/branch policy؛ تصميم deny-by-default للعمليات الجديدة؛ auth abuse control؛ تحديد sessions/recovery؛ مراجعة نشر DB والتعامل مع secrets؛ معالجة مسار start:prod بعد إثبات المخرج الفعلي؛ تحديد سياسة trial والتوقيع بعد signup transaction؛ خطة فحص dependencies حديثة دون تحديث تلقائي.

**التبعيات:** قرارات المنتج أعلاه، topology مستهدف، موافقة exact security/config patches قبل تطبيقها. **الأولوية:** P0، وبعض تحسينات session P1 حسب النطاق.

**معايير القبول:** مستخدم tenant A لا يستطيع قراءة/كتابة بيانات B؛ inactive user/membership/gym تُرفض كما تحدد السياسة؛ لا يرفع العميل role عبر body/token/header؛ ضوابط abuse قابلة للاختبار؛ DB غير معرضة خارج الحدود المعتمدة؛ source لا يحمل secret values؛ سلوك trial واضح ومؤرخ.

**Definition of Done:** policy معتمدة وpatches المصرح بها فقط، مراجعة مستقلة، unit وDB integration في بيئة معزولة، إعادة الفحص الأمني الأصلي المناسب، ووثائق تشغيل/rollback. لا دفع أو نشر تلقائي.

## 4. Phase 2 — إدارة النادي الأساسية

**الأهداف:** تجهيز نادٍ وفروع وموظفين وأعضاء ضمن حدود صلاحيات واضحة.

**المزايا:** gym settings، branch CRUD/status، دعوة الموظف وقبولها وإلغاءها وتغيير دوره ومنح فروع، إنشاء Member والبحث والتعديل والتعطيل، معالجة duplicate identities، pagination/filtering، ownership policy وaudit trail للعمليات الحساسة.

**التبعيات:** Phase 1 وقرار member identity وسياسة الملكية. **الأولوية:** P0 للنطاق الأساسي وP1 لتوسع الفروع حسب pilot.

**معايير القبول:** مالك يستطيع إعداد نادٍ وموظف دون DB edits يدوية؛ موظف يرى بيانات وفروع دوره فقط؛ لا membership/branch cross-tenant links؛ البحث يعرض نتائج scoped؛ duplicate/invalid inputs لها أخطاء مفهومة؛ إنشاء الفرع/العضو لا يعطي صلاحيات غير مقصودة.

**Definition of Done:** DTO/API contracts وservices وUI slice متصل واختبارات positive/negative وreal DB integrity، audit events لازمة، توثيق المستخدم وempty/loading/error states. لا تعتبر schema الموجودة إنجازًا لهذه المرحلة وحدها.

## 5. Phase 3 — الخطط والاشتراكات والحضور

**الأهداف:** تقديم رحلة اشتراك عضو يمكن للموظف الاعتماد عليها عند الدخول والتجديد.

**المزايا:** plan CRUD، duration/price/access snapshots حسب سياسة معتمدة، إصدار وتفعيل وتجديد/انتهاء/تعليق/إلغاء اشتراك، branch eligibility، manual check-in وسجل حضور؛ QR اختياري بعد نجاح الأساس مع expiry/replay/duplicate policy.

**التبعيات:** أعضاء وفروع وstaff permissions من Phase 2، وقواعد transition/dates/payment eligibility. **الأولوية:** P0 للاشتراكات والحضور الأساسي؛ P2 لـQR ما لم يثبت شرط pilot.

**معايير القبول:** شراء خطة ينتج صلاحية ذات تواريخ وفروع صحيحة؛ expiry لا يعتمد على تعديل يدوي غير موثق؛ حالات suspend/cancel لا تمنح دخولًا؛ منع تكرار check-in وفق نافذة معتمدة؛ رفض نادٍ/فرع غير مصرح؛ renewal يحفظ التاريخ والقيمة حسب القرار ولا يفسد السجل القديم؛ tests عند حدود اليوم/timezone.

**Definition of Done:** workflows وstate transitions موثقة ومنفذة، اختبارات تواريخ/فروع/overlap/expiry على DB معزولة، UI للرحلة الأساسية، وتقارير تشغيل الحضور الضرورية. لا gateway مطلوب لإثبات check-in؛ الربط المالي يكتمل في Phase 4.

## 6. Phase 4 — تحصيل النادي وفوترة SaaS

**الأهداف:** فصل أموال النادي عن أموال المنصة وتسجيل دورة مالية قابلة للتدقيق.

**المزايا:** payment recording/confirmation/refund حسب scope، receipts، reconciliation، amount/currency checks وidempotency؛ SaaS plans/periods/trial deadline/activation/renewal/grace/suspension/cancellation/billing history منفصلة. اختيار payment provider لا يتم إلا بعد إثبات الحاجة والتحقق من شروطه وتكلفته؛ CARD/INSTAPAY enums ليست تكاملًا.

**التبعيات:** Phase 3، قرارات تجارية عن الدفع الجزئي والاسترجاع والتسعير والضرائب/الفواتير عبر مراجعة متخصصة، وموافقة أي integration/config. **الأولوية:** P0 قبل تحصيل حقيقي؛ الأتمتة الاختيارية P1/P2.

**معايير القبول:** كل تحصيل مرتبط باشتراك وفرع ومحصل في نفس gym؛ amounts سليمة؛ retry لا يكرر التحصيل؛ unpaid/failed لا تتحول paid بلا سبب موثق؛ refund له صلاحية وسجل؛ فواتير SaaS لا تُسجل كمدفوعات MemberSubscription؛ انتهاء trial وتفعيل/تعليق الوصول لهما سلوك معلن؛ invoice history قابل للمراجعة.

**Definition of Done:** financial transitions واختبارات reconciliation/idempotency/failure/retry، مراجعة permission/audit، receipts مفهومة، وإجراء تصحيح وتسوية وتشغيل. لا معالجة بيانات بطاقات مباشرة أو مواصفات مالية غير معتمدة.

## 7. Phase 5 — إكمال Frontend وUX

**الأهداف:** تحويل scaffold إلى تجربة موظف ومالك قابلة للاستخدام بالعربية والإنجليزية.

**المزايا:** auth/onboarding، shell/navigation/gym selector، ApiClient وsession handling، الصفحات الأساسية من Phases 2–4، dashboard محدود بمؤشرات صحيحة، reports scoped، Arabic/English translations وRTL، formatting، validation، loading/error/empty/retry، responsive/a11y.

**التبعيات:** API contracts مستقرة لكل slice؛ قرارات اللغة والمصطلحات والأرقام والتواريخ وصلاحيات presentation. **الأولوية:** P0 للرحلات الأساسية وP1 للتقارير؛ ليست العربية أو UX عملًا تجميليًا مؤجلًا.

**معايير القبول:** مستخدم جديد يكمل رحلة pilot من UI دون Postman أو DB edits؛ token expiry و403 وnetwork failure لها مسار مفهوم؛ اختيار gym لا يخلط cached data؛ كل labels/errors المطلوبة مترجمة؛ RTL صحيح في navigation/forms/tables؛ keyboard وmobile workflows الأساسية تعمل.

**Definition of Done:** design review وfunctional/browser/a11y checks على شاشات موجودة، integration tests للرحلات، عدم عرض actions غير المصرح بها مع بقاء Backend مصدر enforcement، وحفظ دليل validation. هذه المرحلة تجمع الإكمال؛ UI الأساسي يبدأ بالتوازي مع كل vertical slice منذ Phase 2.

## 8. Phase 6 — الاختبار والجودة

**الأهداف:** إغلاق فجوة نجاح mocks مقابل سلامة المنتج الفعلي.

**الأعمال:** تحديث starter E2E ليتوافق مع routes المسجلة، fixture DB معزولة، migrations من الصفر ومن نسخة سابقة، transaction/constraint tests، API contract وtenant/role/branch denial tests، frontend journeys، type/lint/build checks، coverage ذات معنى، performance baseline لأحجام pilot.

**التبعيات:** أعمال Phases 1–5 وفهم بيئة اختبار آمنة. **الأولوية:** P0 مستمر؛ ليست مرحلة يبدأ فيها الاختبار لأول مرة.

**معايير القبول:** رحلة onboarding→member→subscription→payment→attendance→renewal ناجحة؛ اختبار عزل A/B يرفض reads/writes الممنوعة؛ dates/decimal/duplicates/retries صحيحة؛ builds من checkout نظيف قابلة للتكرار؛ لا اعتماد على production credentials أو shared DB في الاختبارات؛ failures موثقة ومحسومة قبل gate.

**Definition of Done:** نتائج checks محفوظة ضمن آلية التسليم المعتمدة لاحقًا، متطلبات قبول متفق عليها، coverage للمنطق الحساس دون اختلاق نسبة، مراجعة regressions وknown limitations. أي CI security change يحتاج موافقة منفصلة.

## 9. Phase 7 — بنية الإنتاج والتشغيل

**الأهداف:** نشر متكرر وآمن واستعادة مثبتة قبل بيانات العملاء الحقيقية.

**الأعمال:** deployment architecture وruntime paths، private DB، TLS/domain، secrets store، migration process، health/readiness، structured logs دون credentials، error tracking/monitoring/alerts، backup retention/encryption/restore، RPO/RTO، incident/runbook/support، access management وسياسة privacy/export/retention.

**التبعيات:** Phases 1–6، مزود استضافة وميزانية ومالكو تشغيل، موافقات منفصلة على config/CI/production/deployment. **الأولوية:** P0 قبل pilot الحقيقي. تصميم المتطلبات والاستعادة يبدأ مبكرًا؛ اكتمال التحقق هنا gate.

**معايير القبول:** deploy/build/migrate على staging من إجراءات موثقة؛ restore في بيئة منفصلة ضمن RPO/RTO المعتمدين؛ alerts تصل إلى مسؤول محدد وتجرب؛ DB network مقيد؛ logs لا تكشف secrets؛ خطة رجوع تطبيق واستعادة بيانات متوافقتان؛ صلاحيات الدعم محدودة ومُدققة.

**Definition of Done:** staging evidence وrestore drill وrelease checklist وapproval صريحة للنشر المستهدف؛ لا اعتبار Docker volume backup أو README link deployment. لا تنفيذ تلقائي في هذه المهمة.

## 10. Phase 8 — Pilot والإطلاق التجاري

**الأهداف:** إثبات القيمة التشغيلية والاستعداد للدفع قبل التوسع.

**المزايا والأعمال:** عملاء pilot من شريحة مختارة، onboarding وتدريب وترحيل مضبوط، قناة دعم، قياس completion/adoption/errors/support وrenewal intent، feedback وفرز bugs، التحقق من pricing/business model، إعلان scope وأسعار وشروط معتمدة.

**التبعيات:** gates التشغيل والجودة والأمان مكتملة، مسؤول خدمة وميزانية، موافقة على التعامل مع بيانات حقيقية والعقود والنشر. **الأولوية:** P0 كبوابة تجارية.

**معايير القبول:** المهام الأساسية تُنجز بلا workaround غير متفق عليه؛ لا blocker isolation/data-loss؛ الاستعادة والدعم جاهزان؛ عتبات الاستخدام وجودة البيانات واستعداد الدفع محددة قبل pilot ومقاسة فعليًا؛ قرار go/no-go موثق مع أصحاب القرار.

**Definition of Done:** تقرير pilot بأدلة ومشكلات وقرارات، scope وpricing معتمدان، launch checklist مكتملة، موافقة إطلاق مستقلة. لا ادعاء PMF من عدد زيارات أو demo ناجح واحد.

## 11. تبعيات ومعالم الإطلاق

```mermaid
flowchart TD
  D[قرارات المنتج والسياسات] --> S[1: security boundaries]
  S --> C[2: core gym management]
  C --> M[3: subscriptions and attendance]
  M --> P[4: member payments and SaaS billing]
  C --> U[5: UI slices and UX completion]
  M --> U
  P --> U
  S --> Q[6: quality gates throughout]
  U --> Q
  Q --> O[7: production and recovery verification]
  O --> T[8: controlled pilot]
  T --> G{Evidence meets agreed criteria?}
  G -->|Yes plus approval| L[Commercial launch]
  G -->|No| F[Prioritized corrections]
  F --> Q
```

| المعلم | الدليل المطلوب | الوضع الحالي |
|---|---|---|
| M0: الحقيقة الحالية موثقة | التقارير الأربعة ومراجع source وحدود checks | هذا التسليم؛ لا اعتماد منتج تلقائي |
| M1: حدود الوصول معتمدة ومختبرة | policy وdeny tests وDB checks | جزئي حاليًا؛ tenant read فقط |
| M2: أول vertical slice | موظف يدير عضوًا واشتراكًا وحضورًا من UI | غير متحقق |
| M3: دورة مالية قابلة للتدقيق | تحصيل/إيصال/تسوية وSaaS lifecycle منفصل | غير متحقق |
| M4: جاهزية تشغيل | build/deploy/monitor/restore evidence | غير متحقق |
| M5: pilot ناجح بمعايير مسبقة | بيانات استخدام/feedback/استعداد دفع | غير متحقق |
| M6: go-live | إغلاق blockers وموافقة النشر والخدمة | غير معتمد |

## 12. حدود الإصدار الأول المقترحة

يُقترح التركيز على تشغيل نادٍ محدود النطاق: إعداد الموظف والعضو والخطة والاشتراك والتحصيل الأساسي والحضور وتجديد واضح، مع تقارير ضرورية وعربية وRTL واستعادة. QR وmember portal وenterprise/SSO والحصص والتدريب والتكاملات الموسعة تؤجل إلى أن تثبت حاجة أو تعتمد ضمن pilot. هذا ترتيب مقترح، وليس إعلان حذف متطلبات أو خطة تجارية معتمدة.

أي طلب تنفيذ لاحق يبدأ بخطة exact changes والملفات/العقود المتأثرة ومعايير التحقق، ثم الموافقة المطلوبة للأعمال الكبرى أو الأمنية. لا يُستخدم هذا التقرير كإذن عام لتغيير الكود أو schema أو CI أو push/deploy.
