# Member profile migration review

Approved strategy: add gym-owned `firstName`, `lastName`, `email`, and `phone` to
Member. Names become required; contacts remain nullable. Make `userId` and `user`
optional. Keep the existing `(userId, gymId)` uniqueness and User foreign key.

Backfill, in a single PostgreSQL transaction:

1. Add all four new columns as nullable TEXT, without defaults.
2. Join each existing Member to User using the existing `Member.userId = User.id`
   foreign key. Copy User.firstName to Member.firstName, User.lastName to
   Member.lastName, User.email to Member.email, and User.phone to Member.phone.
   Copy values exactly, without trimming, case conversion, or replacing nulls.
3. Set the two name columns NOT NULL. If any name cannot be populated, the
   migration fails and the entire transaction rolls back; no placeholder is used.
4. Drop NOT NULL on userId. Existing links remain untouched.

Only newly introduced columns are backfilled. Existing Member IDs, user links,
gym links, status, timestamps, subscriptions, branch assignments, and User rows
are untouched. No rows or constraints are deleted. Contact uniqueness is not
introduced: shared contact details are allowed and no deduplication occurs.
The existing composite tenant foreign keys remain unchanged.

The migration locks Member while it changes and backfills the table. Before an
authorized rollout, assess table size and lock duration on a disposable copy,
retain a database backup, and coordinate deployment of the new application.
The old application cannot create members after the required name columns are
introduced. Do not deploy this code before applying the approved migration.

Prepared SQL: `prisma/migrations/20261207000000_member_owned_profile/migration.sql`.
No database migration is applied by implementation or verification.

Future operator command, only with explicit database-target approval:

```powershell
.\node_modules\.bin\prisma.cmd migrate deploy --config prisma7.config.ts
```

This command applies ALL pending migrations, so review the target's migration
history before running it. Do not run it against production or Neon as part of
this task. Avoid a destructive schema rollback: preserve newly entered profiles.
