/*
  Warnings:

  - You are about to drop the column `event_hash` on the `Subscription` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Subscription" DROP COLUMN "event_hash",
ADD COLUMN     "subscription_hash" VARCHAR(64);
