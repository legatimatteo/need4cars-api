import prisma from "../config/prisma";
import { Prisma } from "../../prisma/generated/prisma";
import createHash from "../utils/hashManager";

class SubscriptionServices {
  async countSubscribers(_event_id: number) {
    try {
      return await prisma.subscription.count({
        where: { event_id: _event_id },
      });
    } catch (error) {
      console.error("Error fetching event by id:", error);
      throw new Error("Unable to retrieve the event.");
    }
  }

  async isCarAlreadySubscribed(_event_id: number, _car_id: number) {
    try {
      return !!(await prisma.subscription.findFirst({
        where: {
          AND: [
            {
              event_id: _event_id,
            },
            { car_id: _car_id },
          ],
        },
      }));
    } catch (error) {
      console.error("Error fetching event by id:", error);
      throw new Error("Unable to retrieve the event.");
    }
  }

  async subscribeAttendeeAndCarToEvent(
    _event_id: number,
    _package_id: number,
    _attendee_id: number,
    _car_id: number,
    _notes: string,
  ) {
    try {
      const newSubscription = await prisma.subscription.create({
        data: {
          attendee_id: _attendee_id,
          car_id: _car_id,
          event_id: _event_id,
          package_id: _package_id,
          notes: _notes,
        },
      });
      const hashedId = await createHash(
        `${newSubscription.id.toString()}_${newSubscription.event_id.toString()}`,
      );

      const updatedSubscription = await prisma.subscription.update({
        where: { id: newSubscription.id },
        data: { subscription_hash: hashedId },
        include: {
          Attendee: true,
          Event: true,
          Car: true,
          Package: true,
        },
      });

      return updatedSubscription;
    } catch (error: any) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2002" && Array.isArray(error.meta?.target)) {
          const target = error.meta.target as string[];

          if (
            target.includes("event_id") &&
            target.includes("attendee_id") &&
            target.includes("car_id")
          ) {
            throw new Error(
              "This attendee is already registered for this event with this car.",
            );
          }
        }
      }

      console.error("Error creating subscription:", error);
      throw new Error("Unable to create subscription.");
    }
  }

  async getSubscriptionUsingHash(_hash: string) {
    try {
      return await prisma.subscription.findFirst({
        where: { subscription_hash: _hash },
        include: {
          Attendee: true,
          Event: true,
          Car: true,
          Package: true,
        },
      });
    } catch (error) {
      console.error("Error fetching subscription by hash:", error);
      throw new Error("Unable to retrieve the subscription.");
    }
  }
}

export default new SubscriptionServices();
