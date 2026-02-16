-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "location_description" VARCHAR(511),
ADD COLUMN     "payment_information" VARCHAR(511);

-- AlterTable
ALTER TABLE "Subscription" ADD COLUMN     "event_hash" VARCHAR(64);
