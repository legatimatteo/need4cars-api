/*
  Warnings:

  - A unique constraint covering the columns `[attendee_id,event_id,car_id]` on the table `event_attendee` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "event_attendee_attendee_id_event_id_key";

-- CreateIndex
CREATE UNIQUE INDEX "event_attendee_attendee_id_event_id_car_id_key" ON "event_attendee"("attendee_id", "event_id", "car_id");
