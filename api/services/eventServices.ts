import prisma from "../config/prisma";
import { Prisma } from "../../prisma/generated/prisma";

class EventServices {
  async getNextEvent(_fromDate: Date) {
    try {
      return await prisma.event.findFirst({
        where: { end_date_time: { gt: _fromDate } },
        orderBy: { start_date_time: "asc" },
        include: {
          Packages: true,
        },
      });
    } catch (error) {
      console.error("Error searching next event:", error);
      throw new Error("Unable to search the next event.");
    }
  }
  async checkEventExistsAndSubscriptionWindowIsOpen(_event_id: number) {
    try {
      return await prisma.event.findUnique({
        where: {
          id: _event_id,
          AND: [
            {
              registration_open_at: {
                lte: new Date(),
              },
            },
            {
              OR: [
                {
                  registration_close_at: {
                    gt: new Date(),
                  },
                },
                {
                  registration_close_at: null,
                },
              ],
            },
          ],
        },
      });
    } catch (error) {
      console.error("Error fetching event by id:", error);
      throw new Error("Unable to retrieve the event.");
    }
  }
}

export default new EventServices();
