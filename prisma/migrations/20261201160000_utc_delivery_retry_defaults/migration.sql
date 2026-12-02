-- Prisma DateTime is stored as a UTC timestamp without time zone.
ALTER TABLE "EmailDelivery" ALTER COLUMN "nextAttemptAt" SET DEFAULT (CURRENT_TIMESTAMP AT TIME ZONE 'UTC');
ALTER TABLE "StockAlert" ALTER COLUMN "nextAttemptAt" SET DEFAULT (CURRENT_TIMESTAMP AT TIME ZONE 'UTC');
