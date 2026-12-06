# Database Reference

مرجع source schema، وليس introspection لقاعدة حية. توجد **10 Models و11 enums**. generator prisma-client إلى src/generated/prisma، datasource PostgreSQL. [prisma/schema.prisma:1](D:/GymFlow/apps/backend/prisma/schema.prisma:1). لا migrations نُفذت في هذا العمل.

## ER diagram — العلاقات المعرفة

~~~mermaid
erDiagram
  User ||--o{ GymMembership : staff_identity
  Gym ||--o{ GymMembership : staff
  Gym ||--o{ Branch : branches
  GymMembership ||--o{ StaffBranchAccess : grants
  Branch ||--o{ StaffBranchAccess : staff_grants
  User ||--o{ Member : member_identity
  Gym ||--o{ Member : members
  Gym ||--o{ MembershipPlan : plans
  Member ||--o{ MemberSubscription : subscriptions
  MembershipPlan ||--o{ MemberSubscription : chosen_plan
  MemberSubscription ||--o{ MemberBranchAccess : allowed_branches
  Branch ||--o{ MemberBranchAccess : member_grants
  MemberSubscription ||--o{ Payment : payments
  Branch ||--o{ Payment : collected_at
  GymMembership ||--o{ Payment : received_by
~~~

أطراف child-required من foreign keys؛ لا يعني وجود صفر أو أكثر records أن API ينشئها. Gym→Payment ملكية مستنتجة عبر composite parent relations، لا direct Gym relation في schema.

## Enums

| Enum | القيم | الدليل |
|---|---|---|
| PlatformRole | `USER`, `SUPER_ADMIN` | [prisma/schema.prisma:11](D:/GymFlow/apps/backend/prisma/schema.prisma:11) |
| GymRole | `OWNER`, `ADMIN`, `MANAGER`, `TRAINER`, `RECEPTIONIST` | [prisma/schema.prisma:17](D:/GymFlow/apps/backend/prisma/schema.prisma:17) |
| BranchAccess | `SINGLE_BRANCH`, `ALL_BRANCHES`, `SELECTED_BRANCHES` | [prisma/schema.prisma:26](D:/GymFlow/apps/backend/prisma/schema.prisma:26) |
| MemberStatus | `ACTIVE`, `INACTIVE` | [prisma/schema.prisma:32](D:/GymFlow/apps/backend/prisma/schema.prisma:32) |
| SubscriptionStatus | `PENDING`, `ACTIVE`, `EXPIRED`, `CANCELLED`, `SUSPENDED` | [prisma/schema.prisma:37](D:/GymFlow/apps/backend/prisma/schema.prisma:37) |
| UserStatus | `ACTIVE`, `INACTIVE` | [prisma/schema.prisma:45](D:/GymFlow/apps/backend/prisma/schema.prisma:45) |
| GymStatus | `TRIAL`, `ACTIVE`, `SUSPENDED`, `CANCELLED` | [prisma/schema.prisma:50](D:/GymFlow/apps/backend/prisma/schema.prisma:50) |
| GymMembershipStatus | `INVITED`, `ACTIVE`, `SUSPENDED` | [prisma/schema.prisma:57](D:/GymFlow/apps/backend/prisma/schema.prisma:57) |
| BranchStatus | `ACTIVE`, `INACTIVE` | [prisma/schema.prisma:63](D:/GymFlow/apps/backend/prisma/schema.prisma:63) |
| PaymentMethod | `CASH`, `CARD`, `INSTAPAY`, `OTHER` | [prisma/schema.prisma:68](D:/GymFlow/apps/backend/prisma/schema.prisma:68) |
| PaymentStatus | `PENDING`, `PAID`, `FAILED`, `REFUNDED` | [prisma/schema.prisma:75](D:/GymFlow/apps/backend/prisma/schema.prisma:75) |

الحالات قيم مخزنة فقط؛ لا transition table أو scheduler أو role permissions تنتج تلقائيًا منها.

## Model User

هوية عامة مشتركة بين عضويات staff وmember؛ لا gymId مباشر. [prisma/schema.prisma:82](D:/GymFlow/apps/backend/prisma/schema.prisma:82)

| Field | Type | Exact schema attributes / relation | المعنى والحدود |
|---|---|---|---|
| id | `String` | `@id @default(cuid())` | معرّف record؛ CUID default حيث يحدده schema. [prisma/schema.prisma:83](D:/GymFlow/apps/backend/prisma/schema.prisma:83) |
| firstName | `String` | `—` | الاسم الأول. [prisma/schema.prisma:84](D:/GymFlow/apps/backend/prisma/schema.prisma:84) |
| lastName | `String` | `—` | اسم العائلة. [prisma/schema.prisma:85](D:/GymFlow/apps/backend/prisma/schema.prisma:85) |
| email | `String` | `@unique` | عنوان بريد؛ unique عالميًا على User فقط. [prisma/schema.prisma:86](D:/GymFlow/apps/backend/prisma/schema.prisma:86) |
| passwordHash | `String` | `—` | hash اعتماد؛ لا يُعاد في API projections. [prisma/schema.prisma:87](D:/GymFlow/apps/backend/prisma/schema.prisma:87) |
| phone | `String?` | `—` | هاتف اختياري؛ لا uniqueness/verification مثبتة. [prisma/schema.prisma:88](D:/GymFlow/apps/backend/prisma/schema.prisma:88) |
| status | `UserStatus` | `@default(ACTIVE)` | الحالة حسب enum ونوع الكيان؛ legal transitions ليست constraint. [prisma/schema.prisma:89](D:/GymFlow/apps/backend/prisma/schema.prisma:89) |
| platformRole | `PlatformRole` | `@default(USER)` | role المنصة؛ ليس GymRole. [prisma/schema.prisma:90](D:/GymFlow/apps/backend/prisma/schema.prisma:90) |
| gymMemberships | `GymMembership[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:92](D:/GymFlow/apps/backend/prisma/schema.prisma:92) |
| gymMembers | `Member[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:93](D:/GymFlow/apps/backend/prisma/schema.prisma:93) |
| createdAt | `DateTime` | `@default(now())` | وقت إنشاء default now(). [prisma/schema.prisma:95](D:/GymFlow/apps/backend/prisma/schema.prisma:95) |
| updatedAt | `DateTime` | `@updatedAt` | توقيت التحديث الذي يديره Prisma؛ ليس SQL trigger مثبتًا. [prisma/schema.prisma:96](D:/GymFlow/apps/backend/prisma/schema.prisma:96) |

**Table constraints/indexes:** `@@index([status])` [prisma/schema.prisma:98](D:/GymFlow/apps/backend/prisma/schema.prisma:98)

## Model Gym

tenant/النادي؛ حالة TRIAL افتراضية ولا trial expiry clock. [prisma/schema.prisma:101](D:/GymFlow/apps/backend/prisma/schema.prisma:101)

| Field | Type | Exact schema attributes / relation | المعنى والحدود |
|---|---|---|---|
| id | `String` | `@id @default(cuid())` | معرّف record؛ CUID default حيث يحدده schema. [prisma/schema.prisma:102](D:/GymFlow/apps/backend/prisma/schema.prisma:102) |
| name | `String` | `—` | اسم الكيان؛ uniqueness بحسب @@unique فقط. [prisma/schema.prisma:103](D:/GymFlow/apps/backend/prisma/schema.prisma:103) |
| slug | `String` | `@unique` | معرف URL-style فريد عالميًا للنادي. [prisma/schema.prisma:104](D:/GymFlow/apps/backend/prisma/schema.prisma:104) |
| email | `String?` | `—` | عنوان بريد؛ unique عالميًا على User فقط. [prisma/schema.prisma:105](D:/GymFlow/apps/backend/prisma/schema.prisma:105) |
| phone | `String?` | `—` | هاتف اختياري؛ لا uniqueness/verification مثبتة. [prisma/schema.prisma:106](D:/GymFlow/apps/backend/prisma/schema.prisma:106) |
| status | `GymStatus` | `@default(TRIAL)` | الحالة حسب enum ونوع الكيان؛ legal transitions ليست constraint. [prisma/schema.prisma:107](D:/GymFlow/apps/backend/prisma/schema.prisma:107) |
| memberships | `GymMembership[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:109](D:/GymFlow/apps/backend/prisma/schema.prisma:109) |
| branches | `Branch[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:110](D:/GymFlow/apps/backend/prisma/schema.prisma:110) |
| members | `Member[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:111](D:/GymFlow/apps/backend/prisma/schema.prisma:111) |
| membershipPlans | `MembershipPlan[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:112](D:/GymFlow/apps/backend/prisma/schema.prisma:112) |
| createdAt | `DateTime` | `@default(now())` | وقت إنشاء default now(). [prisma/schema.prisma:114](D:/GymFlow/apps/backend/prisma/schema.prisma:114) |
| updatedAt | `DateTime` | `@updatedAt` | توقيت التحديث الذي يديره Prisma؛ ليس SQL trigger مثبتًا. [prisma/schema.prisma:115](D:/GymFlow/apps/backend/prisma/schema.prisma:115) |

**Table constraints/indexes:** `@@index([status])` [prisma/schema.prisma:117](D:/GymFlow/apps/backend/prisma/schema.prisma:117)

## Model GymMembership

علاقة staff/مشغّل User بنادٍ مع role وحالة؛ ليست عضوية العميل الرياضية. [prisma/schema.prisma:120](D:/GymFlow/apps/backend/prisma/schema.prisma:120)

| Field | Type | Exact schema attributes / relation | المعنى والحدود |
|---|---|---|---|
| id | `String` | `@id @default(cuid())` | معرّف record؛ CUID default حيث يحدده schema. [prisma/schema.prisma:121](D:/GymFlow/apps/backend/prisma/schema.prisma:121) |
| userId | `String` | `—` | هوية User المرتبطة بالسجل. [prisma/schema.prisma:122](D:/GymFlow/apps/backend/prisma/schema.prisma:122) |
| gymId | `String` | `—` | مفتاح tenant؛ يشارك في composite relations عند تعريفها. [prisma/schema.prisma:123](D:/GymFlow/apps/backend/prisma/schema.prisma:123) |
| role | `GymRole` | `—` | role الموظف داخل النادي؛ لا per-operation policy منفذة. [prisma/schema.prisma:125](D:/GymFlow/apps/backend/prisma/schema.prisma:125) |
| status | `GymMembershipStatus` | `@default(INVITED)` | الحالة حسب enum ونوع الكيان؛ legal transitions ليست constraint. [prisma/schema.prisma:126](D:/GymFlow/apps/backend/prisma/schema.prisma:126) |
| user | `User` | `@relation(fields: [userId], references: [id], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:128](D:/GymFlow/apps/backend/prisma/schema.prisma:128) |
| gym | `Gym` | `@relation(fields: [gymId], references: [id], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:130](D:/GymFlow/apps/backend/prisma/schema.prisma:130) |
| staffBranchAccess | `StaffBranchAccess[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:132](D:/GymFlow/apps/backend/prisma/schema.prisma:132) |
| paymentsReceived | `Payment[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:133](D:/GymFlow/apps/backend/prisma/schema.prisma:133) |
| joinedAt | `DateTime?` | `—` | وقت قبول/انضمام اختياري؛ signup OWNER يضبطه. [prisma/schema.prisma:135](D:/GymFlow/apps/backend/prisma/schema.prisma:135) |
| createdAt | `DateTime` | `@default(now())` | وقت إنشاء default now(). [prisma/schema.prisma:136](D:/GymFlow/apps/backend/prisma/schema.prisma:136) |
| updatedAt | `DateTime` | `@updatedAt` | توقيت التحديث الذي يديره Prisma؛ ليس SQL trigger مثبتًا. [prisma/schema.prisma:137](D:/GymFlow/apps/backend/prisma/schema.prisma:137) |

**Table constraints/indexes:** `@@unique([userId, gymId])` [prisma/schema.prisma:139](D:/GymFlow/apps/backend/prisma/schema.prisma:139)؛ `@@unique([id, gymId])` [prisma/schema.prisma:140](D:/GymFlow/apps/backend/prisma/schema.prisma:140)؛ `@@index([gymId, role])` [prisma/schema.prisma:141](D:/GymFlow/apps/backend/prisma/schema.prisma:141)؛ `@@index([gymId, status])` [prisma/schema.prisma:142](D:/GymFlow/apps/backend/prisma/schema.prisma:142)

## Model Branch

فرع مملوك لنادٍ؛ unique name/code ضمن gym. [prisma/schema.prisma:145](D:/GymFlow/apps/backend/prisma/schema.prisma:145)

| Field | Type | Exact schema attributes / relation | المعنى والحدود |
|---|---|---|---|
| id | `String` | `@id @default(cuid())` | معرّف record؛ CUID default حيث يحدده schema. [prisma/schema.prisma:146](D:/GymFlow/apps/backend/prisma/schema.prisma:146) |
| gymId | `String` | `—` | مفتاح tenant؛ يشارك في composite relations عند تعريفها. [prisma/schema.prisma:147](D:/GymFlow/apps/backend/prisma/schema.prisma:147) |
| name | `String` | `—` | اسم الكيان؛ uniqueness بحسب @@unique فقط. [prisma/schema.prisma:148](D:/GymFlow/apps/backend/prisma/schema.prisma:148) |
| code | `String?` | `—` | كود فرع اختياري؛ unique pair مع Gym. [prisma/schema.prisma:149](D:/GymFlow/apps/backend/prisma/schema.prisma:149) |
| phone | `String?` | `—` | هاتف اختياري؛ لا uniqueness/verification مثبتة. [prisma/schema.prisma:150](D:/GymFlow/apps/backend/prisma/schema.prisma:150) |
| address | `String?` | `—` | عنوان اختياري بلا structured/geographic validation. [prisma/schema.prisma:151](D:/GymFlow/apps/backend/prisma/schema.prisma:151) |
| status | `BranchStatus` | `@default(ACTIVE)` | الحالة حسب enum ونوع الكيان؛ legal transitions ليست constraint. [prisma/schema.prisma:152](D:/GymFlow/apps/backend/prisma/schema.prisma:152) |
| gym | `Gym` | `@relation(fields: [gymId], references: [id], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:154](D:/GymFlow/apps/backend/prisma/schema.prisma:154) |
| staffAccess | `StaffBranchAccess[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:156](D:/GymFlow/apps/backend/prisma/schema.prisma:156) |
| memberBranchAccess | `MemberBranchAccess[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:157](D:/GymFlow/apps/backend/prisma/schema.prisma:157) |
| payments | `Payment[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:158](D:/GymFlow/apps/backend/prisma/schema.prisma:158) |
| createdAt | `DateTime` | `@default(now())` | وقت إنشاء default now(). [prisma/schema.prisma:160](D:/GymFlow/apps/backend/prisma/schema.prisma:160) |
| updatedAt | `DateTime` | `@updatedAt` | توقيت التحديث الذي يديره Prisma؛ ليس SQL trigger مثبتًا. [prisma/schema.prisma:161](D:/GymFlow/apps/backend/prisma/schema.prisma:161) |

**Table constraints/indexes:** `@@unique([gymId, name])` [prisma/schema.prisma:163](D:/GymFlow/apps/backend/prisma/schema.prisma:163)؛ `@@unique([gymId, code])` [prisma/schema.prisma:164](D:/GymFlow/apps/backend/prisma/schema.prisma:164)؛ `@@unique([id, gymId])` [prisma/schema.prisma:165](D:/GymFlow/apps/backend/prisma/schema.prisma:165)؛ `@@index([gymId, status])` [prisma/schema.prisma:166](D:/GymFlow/apps/backend/prisma/schema.prisma:166)

## Model StaffBranchAccess

ربط موظف بفرع داخل نفس Gym عبر composite FKs. [prisma/schema.prisma:169](D:/GymFlow/apps/backend/prisma/schema.prisma:169)

| Field | Type | Exact schema attributes / relation | المعنى والحدود |
|---|---|---|---|
| id | `String` | `@id @default(cuid())` | معرّف record؛ CUID default حيث يحدده schema. [prisma/schema.prisma:170](D:/GymFlow/apps/backend/prisma/schema.prisma:170) |
| gymId | `String` | `—` | مفتاح tenant؛ يشارك في composite relations عند تعريفها. [prisma/schema.prisma:171](D:/GymFlow/apps/backend/prisma/schema.prisma:171) |
| membershipId | `String` | `—` | staff membership المرتبطة بالفرع. [prisma/schema.prisma:172](D:/GymFlow/apps/backend/prisma/schema.prisma:172) |
| branchId | `String` | `—` | الفرع؛ tenant consistency بواسطة relation المركبة. [prisma/schema.prisma:173](D:/GymFlow/apps/backend/prisma/schema.prisma:173) |
| membership | `GymMembership` | `@relation(fields: [membershipId, gymId], references: [id, gymId], onDelete: Cascade)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:175](D:/GymFlow/apps/backend/prisma/schema.prisma:175) |
| branch | `Branch` | `@relation(fields: [branchId, gymId], references: [id, gymId], onDelete: Cascade)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:177](D:/GymFlow/apps/backend/prisma/schema.prisma:177) |
| createdAt | `DateTime` | `@default(now())` | وقت إنشاء default now(). [prisma/schema.prisma:179](D:/GymFlow/apps/backend/prisma/schema.prisma:179) |

**Table constraints/indexes:** `@@unique([membershipId, branchId])` [prisma/schema.prisma:181](D:/GymFlow/apps/backend/prisma/schema.prisma:181)؛ `@@index([gymId, branchId])` [prisma/schema.prisma:182](D:/GymFlow/apps/backend/prisma/schema.prisma:182)

## Model Member

علاقة عميل النادي User بـGym وحالته؛ منفصلة عن staff. [prisma/schema.prisma:185](D:/GymFlow/apps/backend/prisma/schema.prisma:185)

| Field | Type | Exact schema attributes / relation | المعنى والحدود |
|---|---|---|---|
| id | `String` | `@id @default(cuid())` | معرّف record؛ CUID default حيث يحدده schema. [prisma/schema.prisma:186](D:/GymFlow/apps/backend/prisma/schema.prisma:186) |
| userId | `String` | `—` | هوية User المرتبطة بالسجل. [prisma/schema.prisma:187](D:/GymFlow/apps/backend/prisma/schema.prisma:187) |
| gymId | `String` | `—` | مفتاح tenant؛ يشارك في composite relations عند تعريفها. [prisma/schema.prisma:188](D:/GymFlow/apps/backend/prisma/schema.prisma:188) |
| status | `MemberStatus` | `@default(ACTIVE)` | الحالة حسب enum ونوع الكيان؛ legal transitions ليست constraint. [prisma/schema.prisma:190](D:/GymFlow/apps/backend/prisma/schema.prisma:190) |
| user | `User` | `@relation(fields: [userId], references: [id], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:192](D:/GymFlow/apps/backend/prisma/schema.prisma:192) |
| gym | `Gym` | `@relation(fields: [gymId], references: [id], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:194](D:/GymFlow/apps/backend/prisma/schema.prisma:194) |
| subscriptions | `MemberSubscription[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:196](D:/GymFlow/apps/backend/prisma/schema.prisma:196) |
| createdAt | `DateTime` | `@default(now())` | وقت إنشاء default now(). [prisma/schema.prisma:198](D:/GymFlow/apps/backend/prisma/schema.prisma:198) |
| updatedAt | `DateTime` | `@updatedAt` | توقيت التحديث الذي يديره Prisma؛ ليس SQL trigger مثبتًا. [prisma/schema.prisma:199](D:/GymFlow/apps/backend/prisma/schema.prisma:199) |

**Table constraints/indexes:** `@@unique([userId, gymId])` [prisma/schema.prisma:201](D:/GymFlow/apps/backend/prisma/schema.prisma:201)؛ `@@unique([id, gymId])` [prisma/schema.prisma:202](D:/GymFlow/apps/backend/prisma/schema.prisma:202)؛ `@@index([gymId, status])` [prisma/schema.prisma:203](D:/GymFlow/apps/backend/prisma/schema.prisma:203)

## Model MembershipPlan

تعريف خطة للنادي؛ مدة وسعر ونطاق فروع؛ لا CRUD منفذ. [prisma/schema.prisma:206](D:/GymFlow/apps/backend/prisma/schema.prisma:206)

| Field | Type | Exact schema attributes / relation | المعنى والحدود |
|---|---|---|---|
| id | `String` | `@id @default(cuid())` | معرّف record؛ CUID default حيث يحدده schema. [prisma/schema.prisma:207](D:/GymFlow/apps/backend/prisma/schema.prisma:207) |
| gymId | `String` | `—` | مفتاح tenant؛ يشارك في composite relations عند تعريفها. [prisma/schema.prisma:208](D:/GymFlow/apps/backend/prisma/schema.prisma:208) |
| name | `String` | `—` | اسم الكيان؛ uniqueness بحسب @@unique فقط. [prisma/schema.prisma:210](D:/GymFlow/apps/backend/prisma/schema.prisma:210) |
| description | `String?` | `—` | وصف اختياري للخطة. [prisma/schema.prisma:211](D:/GymFlow/apps/backend/prisma/schema.prisma:211) |
| accessType | `BranchAccess` | `—` | SINGLE/ALL/SELECTED policy؛ على subscription مصمم كsnapshot. [prisma/schema.prisma:213](D:/GymFlow/apps/backend/prisma/schema.prisma:213) |
| durationDays | `Int` | `—` | مدة رقم صحيح؛ positivity غير مفروضة بـCHECK. [prisma/schema.prisma:215](D:/GymFlow/apps/backend/prisma/schema.prisma:215) |
| price | `Decimal` | `@db.Decimal(10, 2)` | Decimal(10,2) سعر plan؛ لا currency field بالخطة. [prisma/schema.prisma:216](D:/GymFlow/apps/backend/prisma/schema.prisma:216) |
| isActive | `Boolean` | `@default(true)` | علم تفعيل plan؛ لا lifecycle service منفذ. [prisma/schema.prisma:218](D:/GymFlow/apps/backend/prisma/schema.prisma:218) |
| gym | `Gym` | `@relation(fields: [gymId], references: [id], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:220](D:/GymFlow/apps/backend/prisma/schema.prisma:220) |
| subscriptions | `MemberSubscription[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:222](D:/GymFlow/apps/backend/prisma/schema.prisma:222) |
| createdAt | `DateTime` | `@default(now())` | وقت إنشاء default now(). [prisma/schema.prisma:224](D:/GymFlow/apps/backend/prisma/schema.prisma:224) |
| updatedAt | `DateTime` | `@updatedAt` | توقيت التحديث الذي يديره Prisma؛ ليس SQL trigger مثبتًا. [prisma/schema.prisma:225](D:/GymFlow/apps/backend/prisma/schema.prisma:225) |

**Table constraints/indexes:** `@@unique([id, gymId])` [prisma/schema.prisma:227](D:/GymFlow/apps/backend/prisma/schema.prisma:227)؛ `@@index([gymId, isActive])` [prisma/schema.prisma:228](D:/GymFlow/apps/backend/prisma/schema.prisma:228)

## Model MemberSubscription

اشتراك عضو في plan؛ dates/status وaccessType snapshot مُصمم؛ لا purchase/renew workflow. [prisma/schema.prisma:231](D:/GymFlow/apps/backend/prisma/schema.prisma:231)

| Field | Type | Exact schema attributes / relation | المعنى والحدود |
|---|---|---|---|
| id | `String` | `@id @default(cuid())` | معرّف record؛ CUID default حيث يحدده schema. [prisma/schema.prisma:232](D:/GymFlow/apps/backend/prisma/schema.prisma:232) |
| gymId | `String` | `—` | مفتاح tenant؛ يشارك في composite relations عند تعريفها. [prisma/schema.prisma:233](D:/GymFlow/apps/backend/prisma/schema.prisma:233) |
| memberId | `String` | `—` | Member صاحب الاشتراك، في Gym نفسه. [prisma/schema.prisma:234](D:/GymFlow/apps/backend/prisma/schema.prisma:234) |
| planId | `String` | `—` | MembershipPlan للاشتراك، في Gym نفسه. [prisma/schema.prisma:235](D:/GymFlow/apps/backend/prisma/schema.prisma:235) |
| payments | `Payment[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:237](D:/GymFlow/apps/backend/prisma/schema.prisma:237) |
| accessType | `BranchAccess` | `—` | SINGLE/ALL/SELECTED policy؛ على subscription مصمم كsnapshot. [prisma/schema.prisma:240](D:/GymFlow/apps/backend/prisma/schema.prisma:240) |
| status | `SubscriptionStatus` | `@default(PENDING)` | الحالة حسب enum ونوع الكيان؛ legal transitions ليست constraint. [prisma/schema.prisma:242](D:/GymFlow/apps/backend/prisma/schema.prisma:242) |
| startDate | `DateTime` | `—` | بداية الاشتراك؛ لا تحقق endDate>startDate في schema. [prisma/schema.prisma:244](D:/GymFlow/apps/backend/prisma/schema.prisma:244) |
| endDate | `DateTime` | `—` | نهاية الاشتراك؛ لا scheduler/expiry auto-transition منفذ. [prisma/schema.prisma:245](D:/GymFlow/apps/backend/prisma/schema.prisma:245) |
| member | `Member` | `@relation(fields: [memberId, gymId], references: [id, gymId], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:247](D:/GymFlow/apps/backend/prisma/schema.prisma:247) |
| plan | `MembershipPlan` | `@relation(fields: [planId, gymId], references: [id, gymId], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:249](D:/GymFlow/apps/backend/prisma/schema.prisma:249) |
| branches | `MemberBranchAccess[]` | `—` | Prisma relation collection؛ ليست scalar column أو workflow. [prisma/schema.prisma:251](D:/GymFlow/apps/backend/prisma/schema.prisma:251) |
| createdAt | `DateTime` | `@default(now())` | وقت إنشاء default now(). [prisma/schema.prisma:253](D:/GymFlow/apps/backend/prisma/schema.prisma:253) |
| updatedAt | `DateTime` | `@updatedAt` | توقيت التحديث الذي يديره Prisma؛ ليس SQL trigger مثبتًا. [prisma/schema.prisma:254](D:/GymFlow/apps/backend/prisma/schema.prisma:254) |

**Table constraints/indexes:** `@@unique([id, gymId])` [prisma/schema.prisma:256](D:/GymFlow/apps/backend/prisma/schema.prisma:256)؛ `@@index([gymId, status])` [prisma/schema.prisma:257](D:/GymFlow/apps/backend/prisma/schema.prisma:257)؛ `@@index([memberId, status])` [prisma/schema.prisma:258](D:/GymFlow/apps/backend/prisma/schema.prisma:258)؛ `@@index([endDate])` [prisma/schema.prisma:259](D:/GymFlow/apps/backend/prisma/schema.prisma:259)

## Model MemberBranchAccess

قائمة فروع مرتبطة باشتراك في نفس Gym؛ لا enforcement لعددها/نوع policy. [prisma/schema.prisma:262](D:/GymFlow/apps/backend/prisma/schema.prisma:262)

| Field | Type | Exact schema attributes / relation | المعنى والحدود |
|---|---|---|---|
| id | `String` | `@id @default(cuid())` | معرّف record؛ CUID default حيث يحدده schema. [prisma/schema.prisma:263](D:/GymFlow/apps/backend/prisma/schema.prisma:263) |
| gymId | `String` | `—` | مفتاح tenant؛ يشارك في composite relations عند تعريفها. [prisma/schema.prisma:264](D:/GymFlow/apps/backend/prisma/schema.prisma:264) |
| subscriptionId | `String` | `—` | الاشتراك؛ relation مركبة بنفس Gym. [prisma/schema.prisma:265](D:/GymFlow/apps/backend/prisma/schema.prisma:265) |
| branchId | `String` | `—` | الفرع؛ tenant consistency بواسطة relation المركبة. [prisma/schema.prisma:266](D:/GymFlow/apps/backend/prisma/schema.prisma:266) |
| subscription | `MemberSubscription` | `@relation(fields: [subscriptionId, gymId], references: [id, gymId], onDelete: Cascade)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:268](D:/GymFlow/apps/backend/prisma/schema.prisma:268) |
| branch | `Branch` | `@relation(fields: [branchId, gymId], references: [id, gymId], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:270](D:/GymFlow/apps/backend/prisma/schema.prisma:270) |
| createdAt | `DateTime` | `@default(now())` | وقت إنشاء default now(). [prisma/schema.prisma:272](D:/GymFlow/apps/backend/prisma/schema.prisma:272) |

**Table constraints/indexes:** `@@unique([subscriptionId, branchId])` [prisma/schema.prisma:274](D:/GymFlow/apps/backend/prisma/schema.prisma:274)؛ `@@index([gymId, branchId])` [prisma/schema.prisma:275](D:/GymFlow/apps/backend/prisma/schema.prisma:275)

## Model Payment

سجل دفع مرتبط باشتراك وفرع وstaff receiver داخل نفس Gym؛ لا gateway أو ledger workflow. [prisma/schema.prisma:278](D:/GymFlow/apps/backend/prisma/schema.prisma:278)

| Field | Type | Exact schema attributes / relation | المعنى والحدود |
|---|---|---|---|
| id | `String` | `@id @default(cuid())` | معرّف record؛ CUID default حيث يحدده schema. [prisma/schema.prisma:279](D:/GymFlow/apps/backend/prisma/schema.prisma:279) |
| gymId | `String` | `—` | مفتاح tenant؛ يشارك في composite relations عند تعريفها. [prisma/schema.prisma:281](D:/GymFlow/apps/backend/prisma/schema.prisma:281) |
| subscriptionId | `String` | `—` | الاشتراك؛ relation مركبة بنفس Gym. [prisma/schema.prisma:282](D:/GymFlow/apps/backend/prisma/schema.prisma:282) |
| branchId | `String` | `—` | الفرع؛ tenant consistency بواسطة relation المركبة. [prisma/schema.prisma:283](D:/GymFlow/apps/backend/prisma/schema.prisma:283) |
| receivedByMembershipId | `String` | `—` | staff membership الذي استلم الدفع؛ لا status/role/branch eligibility constraint. [prisma/schema.prisma:284](D:/GymFlow/apps/backend/prisma/schema.prisma:284) |
| amount | `Decimal` | `@db.Decimal(10, 2)` | Decimal(10,2) مبلغ؛ لا positive/check/balance invariant. [prisma/schema.prisma:286](D:/GymFlow/apps/backend/prisma/schema.prisma:286) |
| currency | `String` | `@default("EGP")` | نص افتراضي EGP؛ ليس enum أو سياسة دعم عملات معتمدة. [prisma/schema.prisma:287](D:/GymFlow/apps/backend/prisma/schema.prisma:287) |
| method | `PaymentMethod` | `—` | PaymentMethod؛ لا provider integration مثبت. [prisma/schema.prisma:288](D:/GymFlow/apps/backend/prisma/schema.prisma:288) |
| status | `PaymentStatus` | `@default(PENDING)` | الحالة حسب enum ونوع الكيان؛ legal transitions ليست constraint. [prisma/schema.prisma:289](D:/GymFlow/apps/backend/prisma/schema.prisma:289) |
| reference | `String?` | `—` | مرجع اختياري؛ لا unique/idempotency key constraint. [prisma/schema.prisma:291](D:/GymFlow/apps/backend/prisma/schema.prisma:291) |
| notes | `String?` | `—` | ملاحظات اختيارية؛ سياسة الخصوصية/التنقيح غير محددة. [prisma/schema.prisma:292](D:/GymFlow/apps/backend/prisma/schema.prisma:292) |
| paidAt | `DateTime?` | `—` | وقت دفع اختياري؛ غير مقترن بـPAID عبر CHECK. [prisma/schema.prisma:294](D:/GymFlow/apps/backend/prisma/schema.prisma:294) |
| subscription | `MemberSubscription` | `@relation(fields: [subscriptionId, gymId], references: [id, gymId], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:296](D:/GymFlow/apps/backend/prisma/schema.prisma:296) |
| branch | `Branch` | `@relation(fields: [branchId, gymId], references: [id, gymId], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:298](D:/GymFlow/apps/backend/prisma/schema.prisma:298) |
| receivedBy | `GymMembership` | `@relation(fields: [receivedByMembershipId, gymId], references: [id, gymId], onDelete: Restrict)` | Prisma relation إلى parent؛ راجع fields/references/onDelete الدقيقة. [prisma/schema.prisma:300](D:/GymFlow/apps/backend/prisma/schema.prisma:300) |
| createdAt | `DateTime` | `@default(now())` | وقت إنشاء default now(). [prisma/schema.prisma:302](D:/GymFlow/apps/backend/prisma/schema.prisma:302) |
| updatedAt | `DateTime` | `@updatedAt` | توقيت التحديث الذي يديره Prisma؛ ليس SQL trigger مثبتًا. [prisma/schema.prisma:303](D:/GymFlow/apps/backend/prisma/schema.prisma:303) |

**Table constraints/indexes:** `@@index([gymId, status])` [prisma/schema.prisma:305](D:/GymFlow/apps/backend/prisma/schema.prisma:305)؛ `@@index([subscriptionId])` [prisma/schema.prisma:306](D:/GymFlow/apps/backend/prisma/schema.prisma:306)؛ `@@index([branchId, createdAt])` [prisma/schema.prisma:307](D:/GymFlow/apps/backend/prisma/schema.prisma:307)؛ `@@index([receivedByMembershipId, createdAt])` [prisma/schema.prisma:308](D:/GymFlow/apps/backend/prisma/schema.prisma:308)؛ `@@index([paidAt])` [prisma/schema.prisma:309](D:/GymFlow/apps/backend/prisma/schema.prisma:309)

## Tenant ownership وCascade behavior

User global؛ Gym هو tenant root بمعرّفه id، وتحمل بقية tenant-owned models حقل gymId. composite parent keys مثل (id,gymId) تربط StaffBranchAccess/MemberSubscription/MemberBranchAccess/Payment بparents داخل Gym نفسه. هذا يحمي referential tenant consistency إذا كانت migrations مطبقة، لكنه لا يثبت أن caller مصرح للقراءة/الكتابة.

onDelete Restrict لمعظم parent relations؛ StaffBranchAccess من membership/branch يـCascade، وMemberBranchAccess من subscription يـCascade، ومن branch يـRestrict. ON UPDATE CASCADE مكتوب في SQL foreign keys. لا soft-delete fields أو deletion APIs. [prisma/migrations/20261121205133_init/migration.sql:228](D:/GymFlow/apps/backend/prisma/migrations/20261121205133_init/migration.sql:228)، [prisma/migrations/20261122090526_add_payment_model/migration.sql:42](D:/GymFlow/apps/backend/prisma/migrations/20261122090526_add_payment_model/migration.sql:42).

## Migration definitions

- 20261121205133_init: تسعة domain tables والتسعة enums الأولى والـindexes/FKs؛ [prisma/migrations/20261121205133_init/migration.sql:1](D:/GymFlow/apps/backend/prisma/migrations/20261121205133_init/migration.sql:1).
- 20261122090526_add_payment_model: Payment وPaymentMethod/Status وindexes وثلاث composite FKs؛ [prisma/migrations/20261122090526_add_payment_model/migration.sql:1](D:/GymFlow/apps/backend/prisma/migrations/20261122090526_add_payment_model/migration.sql:1).

الـdefinitions الحالية متسقة بنيويًا مع schema في الجرد النصي؛ لم تُقارن بlive DB أو shadow migration execution.

## Data-integrity gaps — ليست قواعد أعمال مختلقة

لا CHECK لpositive price/amount/durationDays أو endDate>startDate؛ لا قيد يمنع overlapping subscriptions؛ لا تطابق آلي بين Subscription.accessType وعدد branch links؛ لا constraint يضمن PAID↔paidAt أو sum(payments)↔plan price أو currency consistency. receiver relation تضمن Gym نفسه، ولا تضمن ACTIVE/authorized staff أو branch grant. Payment.reference ليس unique. MembershipPlan mutable والسجل لا يخزن snapshot سعر/مدة/عملة في MemberSubscription؛ accessType فقط مصمم كsnapshot.

يمكن بقاء حالة INVITED مع joinedAt، أو PAID دون paidAt، إذا كتب مسار آخر بيانات كهذه؛ لا توجد writes منفذة لهذه الرحلات أو DB checks تمنعها في SQL الحالي. هذه gaps تحتاج business decisions ثم services/constraints/tests، وليست evidence لبيانات فاسدة موجودة. User.email normalization في service فقط؛ ordinary unique index ليس explicit lowercase constraint. Branch.code اختياري ومؤشره unique pair لا يقرر ضرورة وجود code.

لا Attendance/QR/InvitationToken/SaaSBilling/AuditEvent models. لا Row-Level Security أو SQL triggers/functions أو tenant session policy معرف في migrations الحالية؛ gateway/live DB policies غير مفحوصة. لا نحذف أو نضيف أي قيد في مهمة التوثيق.
