# GymFlow — Project Discovery

توثيق مبني على inspection للكود الحالي بتاريخ 6 ديسمبر 2026. النطاق الرئيسي D:/GymFlow/apps/backend، مع مراجعة محدودة لـFrontend/infra لإثبات حدود النظام. **هذه مهمة Documentation فقط: لا source edits أو dependency updates أو DB migrations أو production access.** أُنشئت ملفات التوثيق فقط؛ لم تُشغّل application/tests/scanners أو seed.

## مسار القراءة

| الجمهور/السؤال | الوثيقة المرجعية |
|---|---|
| ماذا أُنجز وما النتيجة؟ | [Executive summary](executive-summary.md) |
| المنتج والعملاء والقواعد | [Business analysis](business-analysis.md) |
| من يستطيع فعل ماذا؟ | [Roles & permissions](roles-permissions.md) |
| الرحلات خطوة بخطوة | [Business workflows](business-workflows.md) |
| كيف يعمل Backend؟ | [Architecture](technical-architecture.md) |
| العقود الفعلية للـAPI | [API inventory](api-inventory.md) |
| كل Models/fields/enums/relations | [Database reference](database-reference.md) |
| حالة كل ميزة | [Feature matrix](feature-matrix.md) |
| الأمن والاختبارات والتدقيق السابق | [Security & quality](security-quality.md) |
| العوائق والمخاطر | [Known gaps & risks](known-gaps-risks.md) |
| الخطوات والقرارات القادمة | [Roadmap](recommended-roadmap.md) |
| بدء العمل للمطور | [Developer onboarding](developer-onboarding.md) |
| شرح قابل للتقديم للعميل | [Client explanation](client-explanation.md) |
| versions/env/Docker | [Configuration & infrastructure](configuration-infrastructure.md) |
| كيف جُمعت الأدلة وحدودها؟ | [Methodology](evidence-methodology.md) |
| هل التوثيق متسق وما الذي لم يُختبر؟ | [Validation](validation-report.md) |

## قواعد قراءة الحالة

- IMPLEMENTED: يوجد behavior في production module graph؛ لا تعني live deployment/test-pass.
- PARTIALLY IMPLEMENTED: جزء حقيقي، مثل schema دون API workflow؛ الجزء الناقص موضح صراحة.
- NOT IMPLEMENTED: لم يوجد التنفيذ المطلوب ضمن النطاق المفحوص.
- PLANNED: لا يُستخدم إلا لخطة موثقة ومعتمدة؛ لا توجد roadmap أعمال معتمدة في repository المفحوص.
- NEEDS VERIFICATION: يحتاج runtime/DB/product-owner evidence غير متاح.

وجود Model أو enum أو starter controller غير مسجل لا يساوي ميزة مسلّمة. Business intent المستنتج من schema موضح باعتباره استنتاجًا، لا قرارًا تجاريًا معتمدًا. كل رقم test هنا inventory ساكن وليس نتيجة تنفيذ. مراجع source لها file:line وبصمات محفوظة في source-snapshot.json؛ قواعد البيانات المنشورة وmigration state لم تُفحص.
