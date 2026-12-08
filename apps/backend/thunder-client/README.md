# GymFlow Members — Thunder Client

## Files and inspection

- `thunder-collection_GymFlow-Members.json`: native Thunder Client export with
  five folders, 21 requests, 21 HTTP status assertions, and create-response ID capture.
- `thunder-environment_GymFlow-Members.template.json`: importable template with
  seven variables and no credentials.
- `validate-members-collection.cjs`: repeatable offline format/contract checks.

Inspected actual sources: `src/members/members.controller.ts`,
`members.service.ts`, all five Members DTOs, `src/main.ts`,
`src/auth/auth.controller.ts`, `auth.service.ts`, `auth.module.ts`,
`dto/login.dto.ts`, `guards/jwt-auth.guard.ts`, `strategies/jwt.strategy.ts`,
`src/gyms/guards/gym-context.guard.ts`, and `gyms.service.ts`.
There is no configured global route prefix in main.ts.

This setup fix changes only this directory. Existing application, schema,
migration, frontend, and build-artifact changes were left untouched. The environment
template already contains baseUrl=http://localhost:3000 and empty accessToken,
gymId, and memberId placeholders; it is intentionally preserved without a Gym ID.

## Import and configuration

1. In VS Code, open Thunder Client → Collections → menu → Import. Select the
   collection JSON and environment-template JSON (the import dialog supports
   both). See the official [import guide](https://docs.thunderclient.com/features/import).
2. In Env, select `GymFlow Members - Local Template` and choose `Set Active`.
   See [environment activation](https://docs.thunderclient.com/features/environments).
3. Fill the variables locally as described below. Keep tokens in local client
   storage; do not save populated exports into this repository.
4. Leave collection/folder Auth unset and requests using explicit headers.
   Missing JWT deliberately has no Authorization header; Missing Gym Context has
   no X-Gym-Id header. Do not add inherited headers/auth that defeat these cases.
5. Use an already prepared local/disposable test backend with the Members schema
   available. This collection does not migrate, seed, or provision anything.
   `baseUrl` must have no trailing slash and no `/members` suffix.
6. If an earlier version was imported, replace/update that imported collection
   with this export so the new setup folder appears. Preserve locally entered
   tokens when updating; importing the blank template again may reset your values.
   Check which environment is active and whether a collection-attached environment
   overrides it before sending requests.

| Variable | Local value / prerequisite |
| --- | --- |
| baseUrl | Defaults to http://localhost:3000, matching main.ts's default port. Adjust for your test server. |
| accessToken | Raw JWT (without Bearer prefix) for an OWNER, ADMIN, or MANAGER in gymId. |
| gymId | Copy the chosen entry's gym.id from Get My Gyms, not membership.id or user.id. Gym must be ACTIVE/TRIAL and membership ACTIVE. |
| memberId | Leave blank before Create; its Tests action saves json.id here. Verify it is populated before any ID request. Alternatively set an existing same-gym member CUID. |
| foreignMemberId | Existing member CUID in a DIFFERENT gym, obtained from authorized test fixtures. Never use a random nonexistent ID to claim isolation was tested. |
| trainerAccessToken | Raw JWT for an active TRAINER staff membership in the SAME gymId. |
| receptionistAccessToken | Raw JWT for an active RECEPTIONIST staff membership in the SAME gymId. |

All three token identities must be ACTIVE Users with ACTIVE GymMemberships.
Roles are loaded from the current membership by the backend; editing JWT role
claims or sending a role header cannot select a role.

Obtain tokens privately through your existing sign-in flow or `POST /auth/login`
with the actual LoginDto fields `email` and `password`; login returns 200 with
`accessToken`. No login request, account provisioning, or password is stored in
this collection. AuthModule configures 15-minute tokens, so refresh expired ones.

You can verify each identity's role and membership beforehand through the
existing `GET /gyms/current` endpoint using that token and gymId, or through
trusted local fixtures. A 403 alone is insufficient proof of the Members role
rule if the token also fails Gym Context checks.

## Fixing the invalid Gym ID

The error `X-Gym-Id must be a valid CUID.` means the header was present but
did not match `^c[a-z0-9]{24}$`. An absent header produces the different message
`X-Gym-Id is required.` An empty template value, an unresolved literal
`{{gymId}}`, whitespace, or a value copied from the wrong response field can
fail validation. A well-formed ID for the wrong record can instead reach the
database checks and return 403/404. The active Thunder Client values have not
been inspected, so the exact value that caused the reported failure is unknown.

The previous collection lacked requests to discover and verify gymId before
Members testing. The setup folder now supplies that workflow:

1. Activate the imported environment. Set accessToken to the login response's
   top-level `accessToken`, without quotes or the `Bearer ` prefix.
   Login does not return a selected Gym: its top-level keys are message,
   accessToken, tokenType, expiresIn, and user.
2. Send **Get My Gyms**: `GET {{baseUrl}}/gyms/mine`. It sends the Bearer header
   and deliberately sends no X-Gym-Id. Expected status is 200, with a top-level
   array (not a data wrapper). Each entry has this shape:

   ```text
   {
     gym: { id: string, name: string, slug: string, status: GymStatus },
     membership: { id: string, role: GymRole, status: GymMembershipStatus }
   }
   ```

3. Choose the intended Gym by name/slug. The endpoint includes invited and
   suspended memberships too: select an entry whose membership.status is ACTIVE
   and whose gym.status is ACTIVE or TRIAL. For all happy-path Members operations,
   choose an OWNER, ADMIN, or MANAGER membership.
4. Copy **that entry's gym.id** into the active environment's gymId field and
   save. Copy only the ID characters: no quotes, spaces, braces, or JSON object.
   Do not copy membership.id, a slug, or the User ID. No response entry is selected
   automatically. An empty array means this user has no Gym memberships; an
   authorized administrator must arrange access outside this collection.
5. Send **Get Current Gym**: `GET {{baseUrl}}/gyms/current`. It sends
   Authorization and X-Gym-Id. Expect 200 with the following object shape:

   ```text
   {
     gym: { id: string, name: string, slug: string, status: GymStatus },
     membership: { id: string, role: GymRole, status: GymMembershipStatus }
   }
   ```

   Verify returned gym.id equals your selected gymId and membership.status is
   ACTIVE. A 401 needs a valid active-user token; 400 needs header correction;
   403 indicates missing/inactive membership or a nonoperational Gym; 404 means
   the Gym was not found. This endpoint checks Gym Context, not Members role
   permission.
6. Now run Create Member. Its saved response ID is a **member ID**, separate from
   gymId. Confirm memberId was populated before testing member detail/update.

Thunder Client documents [response-to-environment extraction](https://docs.thunderclient.com/testing/set-env)
and scripting. The collection's existing native `set-env-var` action is retained
for `json.id → {{memberId}}`. No custom response script or automatic gymId
extraction is added: choosing the first array entry from /gyms/mine could select
an unintended or ineligible Gym. Manual selection handles multiple Gyms safely.
Execution of extraction in the user's installed extension has not been verified.

## Running

First run the `00 Setup - Select and Verify Gym` requests individually, pausing
between them to configure the selected gymId. Do not run the complete collection
with gymId blank.

Then run the `01 Members - Happy Path` folder in displayed order, starting with
Create Member. Confirm the create response is 201 and that the active environment
now contains a valid, nonempty memberId. **Do not run ID requests while memberId
is empty**: GET /members/ can resolve to the list route and its 200 status alone
would be misleading.

Then run the context, cross-gym, and role folders after supplying their fixtures.
Each request includes a Tests-tab status assertion. The Create request also
contains a native `set-env-var` action from `json.id` to `{{memberId}}`.
If your extension does not execute that action, copy the created response's
`id` to memberId manually before continuing.

Use Send per request or Run on the appropriate collection/folder; see the
official [Collection Runner guide](https://docs.thunderclient.com/features/collection-runner).
The complete collection can run in order after ALL fixture variables are ready.
Every repeated full run creates another customer and changes that new customer's
profile/status. There is no delete endpoint or cleanup request.

Headers on ordinary requests:

```http
Authorization: Bearer {{accessToken}}
X-Gym-Id: {{gymId}}
Accept: application/json
Content-Type: application/json
```

Content-Type is included only for JSON writes. Role negatives use their
dedicated token variables. Cross-gym requests retain gymId and change only the
member ID to foreignMemberId; this tests member isolation after valid Gym Context,
rather than testing rejection of access to another Gym.

## Request report and expected results

Paths below are relative to `{{baseUrl}}`. Results are expectations from code,
not recorded live server results.

| Request | Method / path | Expected result |
| --- | --- | --- |
| Get My Gyms | GET `/gyms/mine` | 200; array of {gym, membership}; no X-Gym-Id header and no automatic Gym selection. |
| Get Current Gym | GET `/gyms/current` | 200; {gym, membership} for the deliberately selected gymId with active membership. |
| Create Member | POST `/members` | 201; profile with ACTIVE status; saves response id into memberId. |
| List Members | GET `/members` | 200; {items,total,page:1,limit:20,totalPages}, scoped to gymId. |
| List Members - Pagination | GET `/members?page=1&limit=10` | 200; same envelope with page 1, limit 10. |
| List Members - Search and Status | GET `/members?page=1&limit=10&search=Mona&status=ACTIVE` | 200; case-insensitive Mona search across name/contact fields, ACTIVE only. |
| Get Member by ID | GET `/members/{{memberId}}` | 200; memberId profile owned by gymId. |
| Update Member | PATCH `/members/{{memberId}}` | 200; lastName Hassan and phone null; other profile fields preserved. |
| Change Member Status | PATCH `/members/{{memberId}}/status` | 200; member status INACTIVE; repeat is idempotent. |
| Missing JWT | GET `/members` | 401; JWT authentication rejects before Gym Context. |
| Missing Gym Context | GET `/members` | 400; message: X-Gym-Id is required. |
| Invalid Gym ID | GET `/members` | 400; message: X-Gym-Id must be a valid CUID. |
| Cross-Gym Get Member | GET `/members/{{foreignMemberId}}` | 404; message: Member not found. |
| Cross-Gym Update Member | PATCH `/members/{{foreignMemberId}}` | 404; message: Member not found.; foreign record unchanged. |
| Cross-Gym Change Status | PATCH `/members/{{foreignMemberId}}/status` | 404; message: Member not found.; foreign status unchanged. |
| Trainer - List Denied | GET `/members` | 403; message: You cannot perform this member operation.; no member changes. |
| Trainer - Get Denied | GET `/members/{{memberId}}` | 403; message: You cannot perform this member operation.; no member changes. |
| Trainer - Create Denied | POST `/members` | 403; message: You cannot perform this member operation.; no member changes. |
| Trainer - Update Denied | PATCH `/members/{{memberId}}` | 403; message: You cannot perform this member operation.; no member changes. |
| Trainer - Status Denied | PATCH `/members/{{memberId}}/status` | 403; message: You cannot perform this member operation.; no member changes. |
| Receptionist - Status Denied | PATCH `/members/{{memberId}}/status` | 403; message: You cannot perform this member operation.; no member changes. |

For cross-gym writes, separately inspect the authorized foreign-gym fixture if
you need evidence its state was preserved. The collection never switches Gym
Context to read the foreign record.

## Actual request and response contracts

Create body:

```json
{
  "firstName": "Mona",
  "lastName": "Ali",
  "email": "mona@example.com",
  "phone": "+201000000000"
}
```

Update body:

```json
{ "lastName": "Hassan", "phone": null }
```

Status body:

```json
{ "status": "INACTIVE" }
```

Create requires firstName and lastName: nonblank strings up to 50 characters.
Email and phone are optional/null. Email must be valid and at most 254 characters;
phone is a nonblank string up to 20 characters, without country-specific parsing.
Update accepts a nonempty subset of those four fields. Names cannot be null;
explicit null clears contacts. Writes trim names/phone and lowercase email.
Only ACTIVE and INACTIVE are valid statuses. Profile create/update cannot set
status, userId, gymId, branchIds, or subscriptions; unknown fields return 400.

All create/detail/update/status responses are direct profile objects with these
exact selected keys, not wrapped in a `member` or `data` property:

```text
id, gymId, firstName, lastName, email, phone, status, createdAt, updatedAt
```

IDs are CUID strings, contacts are strings/null, and timestamps serialize as ISO
date strings. The selected profile excludes userId, shared User/password data,
and subscriptions. After Create, manually verify gymId equals your active
variable, names/contact match the body, status is ACTIVE, and no User data is
present. After Update verify lastName is Hassan and phone is null; after status
change verify status is INACTIVE.

List responses are:

```text
{ items: [profile, ...], total: number, page: number, limit: number, totalPages: number }
```

Defaults: page 1, limit 20. Valid page range 1–1,000,000; limit 1–100; both are
integers. Search is at most 100 characters, trimmed, case-insensitive contains
across firstName, lastName, email, phone. Status filtering accepts ACTIVE or
INACTIVE. Ordering is createdAt descending then id descending. Empty results
have items [], total 0 and totalPages 0. Do not expect exact totals or only your
new member when other local fixtures exist.

The status-filter example runs before the status change so the created Mona is
still ACTIVE. Rerunning it after the status change should exclude that member.

Expected roles: OWNER/ADMIN/MANAGER pass all five operations; RECEPTIONIST can
view/create/update but cannot change status; TRAINER is denied all five.
The six role requests include a valid body/ID/context so authorization, rather
than DTO validation, is the intended failure point.

Missing/invalid Gym Context and cross-gym/role messages in the report come
directly from existing exceptions. Missing JWT expects 401; no fragile exact
passport error-message match is embedded. Native assertions check HTTP status,
not complete response bodies or persisted database state; use the manual
response checks above to assess those.

## Validation results and limits

Run from the Backend root:

```powershell
node thunder-client/validate-members-collection.cjs
```

**PASS:** both JSON exports parse; native export fields, unique IDs and folder
references, seven declared variables and all references, all five method/path
pairs plus two Gym setup routes, explicit/omitted headers, URL/query consistency, 21 status assertions,
create ID-capture configuration, and example body field/length/status checks.

**Live read-only smoke check:** unauthenticated GET requests to
http://127.0.0.1:3000/gyms/mine, /gyms/current, and /members each returned 401.
This confirms a running local server rejects missing JWTs on those paths. No
credentials were available to this task, so it does not verify authenticated
responses, Gym Context resolution, database availability, or Members writes.

Format follows a published [native collection export](https://raw.githubusercontent.com/LSEG-API-Samples/Article.RDP.VSCode.ThunderClient/main/thunder-collection_RDP%20APIs%20Collection.json)
and [environment export](https://raw.githubusercontent.com/LSEG-API-Samples/Article.RDP.VSCode.ThunderClient/main/thunder-environment_RDP%20APIs%20Environment.json);
import behavior was checked against official documentation. The validator is a
local structural/contract check, not an official Thunder Client JSON-schema
validator. It does not replace the application's full DTO validator.

**NOT VERIFIED:** import/activation in an installed Thunder Client extension,
execution of its tests/ID-capture action, authenticated live endpoint responses,
fixture roles, cross-gym record existence/preservation, or database constraints.
No application startup, authenticated database reads/writes, migration,
account/role changes, commits, or pushes were performed for this setup fix.

