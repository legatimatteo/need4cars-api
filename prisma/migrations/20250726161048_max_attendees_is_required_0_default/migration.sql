/*
  Warnings:

  - Made the column `max_attendees` on table `Event` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Event" ALTER COLUMN "max_attendees" SET NOT NULL,
ALTER COLUMN "max_attendees" SET DEFAULT 0;
