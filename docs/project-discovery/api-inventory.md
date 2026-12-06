# API Inventory — أربعة endpoints مسجلة

base URL يعتمد على التشغيل؛ PORT افتراضي 3000 ولا global prefix/versioning في [src/main.ts:5](D:/GymFlow/apps/backend/src/main.ts:5). هذه response projections من الكود وليست captures من server حي. لا request/response tokens أو secrets حقيقية في الأمثلة.

| Method / Route | Controller / Success | Authentication | Headers/permissions | Models |
|---|---|---|---|---|
| POST /auth/register | AuthController؛ explicit 201 | Public | application/json؛ لا caller-supplied role | User، Gym، GymMembership |
| POST /auth/login | AuthController؛ explicit 200 | Public credentials | application/json؛ User ACTIVE | User |
| GET /gyms/mine | GymsController؛ default GET 200 | Bearer JWT + ACTIVE User | لا X-Gym-Id مطلوب؛ own identity only | GymMembership، Gym، User via strategy |
| GET /gyms/current | GymsController؛ default GET 200 | Bearer JWT + ACTIVE User | X-Gym-Id scalar CUID؛ ACTIVE membership؛ TRIAL/ACTIVE Gym؛ لا role distinction | GymMembership، Gym، User via strategy |

الأدلة [src/auth/auth.controller.ts:14](D:/GymFlow/apps/backend/src/auth/auth.controller.ts:14) و[src/gyms/gyms.controller.ts:8](D:/GymFlow/apps/backend/src/gyms/gyms.controller.ts:8). Content-Type توصية لتمرير JSON DTO، وليس custom header guard مستقلًا.

## POST /auth/register

### Request: RegisterDto

| Field | Type / rule |
|---|---|
| firstName / lastName | required string، nonempty، max50؛ service trim ثم يرفض trimmed empty |
| email | required email، nonempty، max254؛ service trim/lowercase |
| password | string min8 characters بالـDTO؛ service max72 UTF-8 bytes؛ لا trimming لكلمة المرور |
| phone | optional string max20؛ trimmed empty يصبح null |
| gymName | required string/nonempty max100؛ trim ثم empty check |
| gymSlug | required string/nonempty max100؛ regex ^[a-z0-9]+(?:-[a-z0-9]+)*$ |

DTO validation يسبق normalization؛ لا تُعد uppercase slug input صالحًا لمجرد service lowercase. properties إضافية مثل platformRole أو role تُرفض بـglobal pipe. [src/auth/dto/register.dto.ts:12](D:/GymFlow/apps/backend/src/auth/dto/register.dto.ts:12)، [src/main.ts:7](D:/GymFlow/apps/backend/src/main.ts:7).

### Success projection

~~~typescript
{
  message: "Account registered successfully.",
  accessToken: string,
  tokenType: "Bearer",
  expiresIn: "15m",
  user: { id, firstName, lastName, email, phone, status, platformRole, createdAt },
  gym: { id, name, slug, status }
}
~~~

المقاطع أعلاه shape notation وليست JSON payload كاملًا أو declaration قابلة للترجمة. user/gym fields مأخوذة من select؛ passwordHash لا يرجع. defaults: User ACTIVE/USER، Gym TRIAL؛ membership ACTIVE/OWNER لا تُعاد في response. لا branch أو Member record يُنشأ. [src/auth/auth.service.ts:98](D:/GymFlow/apps/backend/src/auth/auth.service.ts:98)، [src/auth/auth.service.ts:115](D:/GymFlow/apps/backend/src/auth/auth.service.ts:115)، [src/auth/auth.service.ts:142](D:/GymFlow/apps/backend/src/auth/auth.service.ts:142).

### Queries/Errors

prechecks user.email وgym.slug؛ bcrypt12؛ transaction creates User/Gym/GymMembership؛ JWT signing بعد commit. 400 عند validation/trimmed empty/72byte limit؛ 409 للبريد المحجوز أو email/slug موجود، أو P2002 race. source error للبريد المحجوز يحتوي typo حرفيًا “this email is reversed.”؛ لا نغيره بالتوثيق. unexpected DB/JWT errors ليس لها custom public contract، ويجب runtime verification بدل اختراع envelope. [src/auth/auth.service.ts:48](D:/GymFlow/apps/backend/src/auth/auth.service.ts:48)، [src/auth/auth.service.ts:61](D:/GymFlow/apps/backend/src/auth/auth.service.ts:61)، [src/auth/auth.service.ts:150](D:/GymFlow/apps/backend/src/auth/auth.service.ts:150).

## POST /auth/login

Request LoginDto: email required valid email وغير empty؛ password required nonempty string min8؛ service يرفض >72 UTF-8 bytes. LoginDto لا يحتوي max254 للبريد كما في RegisterDto. [src/auth/dto/login.dto.ts:9](D:/GymFlow/apps/backend/src/auth/dto/login.dto.ts:9).

~~~typescript
{
  message: "Login successful.",
  accessToken: string,
  tokenType: "Bearer",
  expiresIn: "15m",
  user: { id, firstName, lastName, email, phone, status, platformRole }
}
~~~

لا createdAt أو gym/membership/currentGym في response. query يختار passwordHash داخليًا لمقارنة bcrypt ثم يستبعده. Unknown user/wrong password →401 “Invalid email or password.”؛ inactive →401 “Account is not active.” **قبل** password compare؛ 400 للـDTO/72bytes؛ DB/signing failures غير موثقة envelope. [src/auth/auth.service.ts:169](D:/GymFlow/apps/backend/src/auth/auth.service.ts:169)، [src/auth/auth.service.ts:195](D:/GymFlow/apps/backend/src/auth/auth.service.ts:195)، [src/auth/auth.service.ts:215](D:/GymFlow/apps/backend/src/auth/auth.service.ts:215).

## GET /gyms/mine

لا DTO/query/body contract محدد؛ identities المرسلة من caller ليست مرجع query. JWT strategy يجلب User؛ service findMany حيث userId=request.user.id، ويرتب membership.createdAt asc. **لا pagination أو status filtering**؛ قد يرجع INVITED/SUSPENDED membership أو غير operational Gym. [src/gyms/gyms.service.ts:17](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:17).

~~~typescript
Array<{
  gym: { id, name, slug, status },
  membership: { id, role, status }
}>
~~~

قد تكون النتيجة []؛ 401 للـJWT/المستخدم غير الصالح أو defensive missing request.user. لا gym header مطلوب. لا DB write.

## GET /gyms/current

X-Gym-Id مطلوب scalar string يطابق ^c[a-z0-9]{24}$؛ لا يقبل header array أو غير CUID-v1. membership query يستخدم userId_gymId؛ status validation ثم frozen context؛ query لاحق لقراءة Gym. [src/gyms/guards/gym-context.guard.ts:15](D:/GymFlow/apps/backend/src/gyms/guards/gym-context.guard.ts:15)، [src/gyms/gyms.service.ts:36](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:36).

~~~typescript
{
  gym: { id, name, slug, status },
  membership: { id, role, status }
}
~~~

| Error | متى؟ |
|---|---|
| 401 | JWT missing/invalid/expired، User missing/inactive، أو غياب authenticated user |
| 400 | header غائب أو ليس CUID scalar مطابقًا |
| 403 | Gym موجود لكن بلا membership؛ أو membership ليست ACTIVE؛ أو Gym ليست TRIAL/ACTIVE |
| 404 | Gym لا يوجد، أو اختفى قبل query الاستجابة |
| 500 internal contract | CurrentGym context غائب بسبب خطأ wiring؛ ليس expected user validation path |

لا write ولا persistent switch؛ إعادة الطلب بـGym آخر مصرح تحقق التبديل. يختلف 403/404 للكائن الموجود/غير الموجود؛ هذا سلوك فعلي يحتاج قرار privacy عند تعميمه. [src/gyms/gyms.service.ts:49](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:49)، [src/gyms/gyms.service.ts:76](D:/GymFlow/apps/backend/src/gyms/gyms.service.ts:76)، [src/gyms/decorators/current-gym.decorator.ts:4](D:/GymFlow/apps/backend/src/gyms/decorators/current-gym.decorator.ts:4).

## Routes غير الموجودة

لا refresh/logout/me، ولا create/update/delete Gym/staff/branch/member/plan/subscription/payment/attendance/QR endpoints في module graph. Starter GET / method في AppController غير مسجل؛ لا يُدرج كـAPI أو health check. لا Swagger/OpenAPI setup في main.ts؛ هذه الوثيقة inventory يدوي مبني على source.
