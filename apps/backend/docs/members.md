# Members management

Members are gym-owned customer profiles. A platform User is a shared login
identity; GymMembership is the staff relationship and role within a gym. The
optional Member.user link does not give staff permission to edit a User.

## API

Every endpoint requires `Authorization: Bearer <token>` and
`X-Gym-Id: <gym-cuid>`. The existing JWT guard and Gym Context guard verify an
active User, active staff membership, and ACTIVE/TRIAL gym before invoking the
service through `@CurrentGym()`.

| Method | Endpoint | Success | Result |
| --- | --- | --- | --- |
| POST | /members | 201 | Created profile |
| GET | /members | 200 | Paginated profiles |
| GET | /members/:id | 200 | Profile |
| PATCH | /members/:id | 200 | Updated profile |
| PATCH | /members/:id/status | 200 | Profile with updated status |

Create example:

```json
{
  "firstName": "Mona",
  "lastName": "Ali",
  "email": "mona@example.com",
  "phone": "+201000000000"
}
```

Example profile response (same shape for create, detail, update, and status):

```json
{
  "id": "caaaaaaaaaaaaaaaaaaaaaaaa",
  "gymId": "cbbbbbbbbbbbbbbbbbbbbbbbb",
  "firstName": "Mona",
  "lastName": "Ali",
  "email": "mona@example.com",
  "phone": "+201000000000",
  "status": "ACTIVE",
  "createdAt": "2026-12-07T10:00:00.000Z",
  "updatedAt": "2026-12-07T10:00:00.000Z"
}
```

PATCH /members/:id accepts any nonempty subset of the four profile fields:

```json
{ "phone": null, "lastName": "Hassan" }
```

PATCH /members/:id/status accepts only:

```json
{ "status": "INACTIVE" }
```

New members default to ACTIVE. ACTIVE and INACTIVE are the existing schema
statuses; either transition is allowed. Repeating the current status succeeds
without a write. Status changes do not cancel subscriptions or rewrite branch
entitlements. There is no delete endpoint or soft deletion.

GET /members?page=1&limit=20&status=ACTIVE&search=Mona returns:

```json
{ "items": [], "total": 0, "page": 1, "limit": 20, "totalPages": 0 }
```

The empty result above illustrates the pagination envelope; nonempty items use
the profile shape. Defaults are page 1 and limit 20. Page must be an integer
1–1,000,000 and limit 1–100. Results sort by createdAt descending, then id
descending. Rows and total use a RepeatableRead transaction. Search is a
case-insensitive contains match across firstName, lastName, email, or phone
(maximum 100 characters); blank search is ignored. Status is optional.

## Validation and identity

- Names are required on create, strings of at most 50 characters, containing
  non-whitespace text. Names cannot be null on update.
- Email is optional/null or a valid email of at most 254 characters.
- Phone is optional/null or a nonblank string of at most 20 characters, following
  the existing project's permissive phone convention; no country-specific
  validation is claimed.
- Names and phone are trimmed on writes; email is lowercased on writes.
- Omitted fields are preserved on update; explicit null clears email or phone.
- Unknown fields are rejected by the existing global ValidationPipe, including
  gymId, userId, status in profile requests, branchIds, and subscriptions.
- Member path IDs follow the project's CUID v1 format.
- There is no established customer email/phone uniqueness rule. Shared contact
  details are allowed within and across gyms. No automatic account matching,
  user linking, password creation, or deduplication occurs.

An empty profile PATCH returns 400. Invalid fields/query/path return 400.
Authentication failures return 401. Disallowed staff roles return 403. Missing
and foreign-gym member IDs both return 404 with `Member not found.` A record
removed between lookup and write also returns 404.

## Authorization and tenant isolation

| Gym role | List/detail | Create/update profile | Change status |
| --- | --- | --- | --- |
| OWNER | Yes | Yes | Yes |
| ADMIN | Yes | Yes | Yes |
| MANAGER | Yes | Yes | Yes |
| RECEPTIONIST | Yes | Yes | No |
| TRAINER | No | No | No |

This is the approved initial business rule. The Members service checks the
verified Gym Context role before querying member data. There is no platform
SUPER_ADMIN bypass. The policy is local to Members, not a new permission
framework. Future trainer access must check a gym-scoped trainer/member
assignment in this policy and in queries; no assignment model or trainer access
is implemented now.

List/count always filter by verified gymId. Detail and mutation use the
existing compound unique key `(id, gymId)`. Mutations follow explicit find,
validate, execute, return. Controllers only route validated DTOs and context.
Safe selects return Member profile fields only, excluding User identity,
passwords, subscription and payment data.

## Subscription-owned multi-branch access

Existing relations remain:

```text
Gym → Member → MemberSubscription → MemberBranchAccess → Branch
                        ↓
                  MembershipPlan
```

The plan's BranchAccess policy and the subscription's snapshot already support
SINGLE_BRANCH, SELECTED_BRANCHES, and ALL_BRANCHES. Explicit access rows are
unique per (subscriptionId, branchId), allowing multiple distinct branches.
Composite foreign keys require subscription and branch to share gymId.
StaffBranchAccess remains a separate staff relationship.

Members CRUD does not create, update, delete, or return branch-access records.
All branchIds requests, including same-gym, duplicate, and foreign-gym arrays,
are rejected. No duplicate MemberBranch model is introduced.

The future Subscription domain must determine eligible active subscriptions,
date/status validity, plan policy, branch eligibility, and any selected-branch
limits before writing access rows. ALL_BRANCHES expansion and behavior for newly
created branches also belong there. This feature does not enforce operational
plan rules or claim that Member ACTIVE implies entitlement to any branch.

## Migration and verification

See [the approved backfill strategy](members-migration.md). The migration is
prepared, not applied. Existing member profiles are copied exactly from User;
future writes are independent. Existing values are not normalized by backfill.

Verification uses mocked Prisma with no database or credentials. Unit tests
check behavior, role policy, scoped query/write arguments, pagination, and
absence of User/subscription writes. HTTP tests exercise real guards and DTO
validation with mocked database state. These tests do not prove live database
foreign-key enforcement or subscription entitlement behavior.

Local commands:

```powershell
npm run build
.\node_modules\.bin\prisma.cmd validate --config prisma7.config.ts
.\node_modules\.bin\prisma.cmd generate --config prisma7.config.ts
npm test -- --runInBand
```

Prisma config reads DIRECT_URL; offline validation/generation may use a
process-local placeholder. Do not print credentials or modify .env. No database
migration, seed, or application startup is required by these checks.
