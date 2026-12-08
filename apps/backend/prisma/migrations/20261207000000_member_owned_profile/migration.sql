-- Reviewed backfill strategy: docs/members-migration.md. Do not apply automatically.
BEGIN;

ALTER TABLE "Member"
  ADD COLUMN "firstName" TEXT,
  ADD COLUMN "lastName" TEXT,
  ADD COLUMN "email" TEXT,
  ADD COLUMN "phone" TEXT;

UPDATE "Member" AS m
SET "firstName" = u."firstName",
    "lastName" = u."lastName",
    "email" = u."email",
    "phone" = u."phone"
FROM "User" AS u
WHERE m."userId" = u."id";

ALTER TABLE "Member"
  ALTER COLUMN "firstName" SET NOT NULL,
  ALTER COLUMN "lastName" SET NOT NULL,
  ALTER COLUMN "userId" DROP NOT NULL;

COMMIT;
