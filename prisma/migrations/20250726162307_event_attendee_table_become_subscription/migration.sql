/*
  Warnings:

  - You are about to drop the `event_attendee` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "event_attendee" DROP CONSTRAINT "event_attendee_attendee_id_fkey";

-- DropForeignKey
ALTER TABLE "event_attendee" DROP CONSTRAINT "event_attendee_car_id_fkey";

-- DropForeignKey
ALTER TABLE "event_attendee" DROP CONSTRAINT "event_attendee_event_id_fkey";

-- DropForeignKey
ALTER TABLE "event_attendee" DROP CONSTRAINT "event_attendee_package_id_fkey";

-- DropTable
DROP TABLE "event_attendee";

-- CreateTable
CREATE TABLE "Subscription" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(6) NOT NULL,
    "attendee_id" INTEGER NOT NULL,
    "event_id" INTEGER NOT NULL,
    "car_id" INTEGER NOT NULL,
    "package_id" INTEGER NOT NULL,
    "registered_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" VARCHAR(50) NOT NULL DEFAULT 'registered',
    "notes" TEXT,

    CONSTRAINT "Subscription_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Subscription_attendee_id_event_id_car_id_key" ON "Subscription"("attendee_id", "event_id", "car_id");

-- AddForeignKey
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_attendee_id_fkey" FOREIGN KEY ("attendee_id") REFERENCES "Attendee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_event_id_fkey" FOREIGN KEY ("event_id") REFERENCES "Event"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_car_id_fkey" FOREIGN KEY ("car_id") REFERENCES "Car"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subscription" ADD CONSTRAINT "Subscription_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "Package"("id") ON DELETE CASCADE ON UPDATE CASCADE;
