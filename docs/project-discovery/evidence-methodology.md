# Evidence & Methodology

## نطاق المصدر

Repository root: D:/GymFlow. Backend: apps/backend. فُحصت application src غير المولدة، tests، Prisma schema/seed/config ومِلَفا migrations، package/lock، TS/Nest/Jest config، Compose وREADME. فُحص Frontend/infra بنطاق محدود لتحديد حدود التنفيذ؛ لا frontend design review أو runtime behavior claim. .agents/skills تعتبر tooling documentation ولا تحول features إلى تنفيذ.

كل [path:line] رابط إلى source مطلق في الجهاز الحالي. source-snapshot.json يحتوي SHA-256 وأطوال الملفات لكل 49 ملفًا بنطاق snapshot، وevidence-index.json يسجل anchors المستخدمة. schema generation في هذه الحزمة parsing نصي فقط؛ لا Prisma executable أو database introspection. أُعيدت مقارنة البصمات بعد التأليف. رُصد تغير متزامن في README.md لم تنفذه هذه المهمة؛ أُعيد فحصه ولم تتغير facts المشار إليها. source-initial-snapshot.json يحفظ البصمة الأولى، وsource-change-log.json يسجل التغير، وsource-snapshot.json يمثل آخر snapshot مراجع. لا ننسب التغير إلى جهة معلومة ولا نرجعه.

Git HEAD يشير refs/heads/master لكن commit لم يُحل من loose ref أثناء الفحص؛ لا claim clean worktree أو commit revision محدد. نستعمل content hashes لتعريف المدخلات، لا ندعي أن DB migrations مطبقة أو أن published environment مطابق.

## ترتيب حجية الأدلة

registered module/controller/service code ثم schema/SQL definitions ثم source tests كـintended behavior ثم README/history. documentation/models لا تثبت route أو deployed table؛ tests declarations لا تعني passing tests؛ source absence يدعم absence ضمن النطاق المفحوص ولا يثبت غياب خدمة خارج repository.

Business requirements مستقاة من behavior الحالي فقط عند تصريح ذلك. target customers/value proposition/SaaS intent استنتاجات مصنفة، وproduct pricing/permissions/transitions decisions غير مؤكدة ما لم ينفذها الكود أو توثق رسميًا. Mermaid diagrams الحالية منفصلة عن توصيات roadmap.

## الأمن والسرية

لم تُفتح .env أو auth stores أو credentials؛ استُخرجت env names من source/config declarations فقط. لم تُنسخ values لكلمات مرور Compose أو secret constants. نُقلت خلاصة آخر security investigation في المحادثة مع توضيح تاريخها وعدم إعادة scans أو تطبيق patches.

## حدود التحقق

لا application start، DB connection، migration/generate/seed، dependency install/update، tests/build/lint، production access، active tests أو commits/push/deploy. بذلك كل runtime success/coverage/deployed state NEEDS VERIFICATION. التحقق المنفذ يخص صحة التوثيق/المراجع/المطابقة/عدم تعديل source، وليس نجاح التطبيق.

## مراجعة متعددة التخصصات

delegated read-only reviews تناولت API/business workflows، وauth/roles/tests/security. جمع parent الأدلة وراجع التعارضات؛ لا agent كتب source أو أجرى تغييرات. قبل نشر هذه الوثائق وحدها إلى docs/project-discovery/ يُفحص عدم overwrite ملفات قائمة وعدم حمل أسرار.
