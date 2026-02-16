import { Request, Response } from "express";
import { sendSuccess, sendError } from "../utils/apiResponseHandler";
import { isError } from "../utils/typeGuard";

import attendeeServices from "../services/attendeeServices";
import carServices from "../services/carServices";
import subscriptionServices from "../services/subscriptionServices";
import attendeesCarsServices from "../services/attendeesCarsServices";
import packageServices from "../services/packageServices";
import eventServices from "../services/eventServices";

import { Prisma } from "../../prisma/generated/prisma";

import { generatePaymentInformationTemplate } from "./templateController";
import { sendEmail } from "../utils/mailer";
import { generateQRCode } from "../utils/qrcode";

/**
 * Controller incaricato di gestire l'iscrizione a un evento
 */
class SubscriptionController {
  subscribeToEvent = async (req: Request, res: Response) => {
    const attendee = req.body.attendee;
    const car = req.body.car;
    const package_id = parseInt(req.body.package);
    const event_id = parseInt(req.body.event);
    const notes = req.body.notes;

    if (!attendee || !car || !package_id || !event_id) {
      return sendError(
        res,
        400,
        "Invalid request. Some required fields are missing.",
      );
    }

    try {
      const db_event =
        await eventServices.checkEventExistsAndSubscriptionWindowIsOpen(
          event_id,
        );
      if (!db_event) {
        return sendError(
          res,
          404,
          `Event with ID ${event_id} not found or subscription window is closed.`,
        );
      }

      if (!packageServices.checkPackageExists(package_id)) {
        return sendError(res, 404, `Package with ID ${package_id} not found.`);
      }

      const db_attendee = await attendeeServices.getOrCreateAttendee(attendee);
      const attendee_id = db_attendee.id;

      const db_car = await carServices.getOrCreateCar(car);
      const car_id = db_car.id;

      const validation = await this.isSubscriptionValid(
        db_event,
        event_id,
        car_id,
        package_id,
      );
      if (!validation.isValid) {
        return sendError(res, 409, validation.error!);
      }

      await attendeesCarsServices.getOrCreateRelation(attendee_id, car_id);

      const newSubscription =
        await subscriptionServices.subscribeAttendeeAndCarToEvent(
          event_id,
          package_id,
          attendee_id,
          car_id,
          notes,
        );


      // Creata l'iscrizione voglio generare il qrcode da inviare via mail
      const qrcode = await generateQRCode(newSubscription.subscription_hash!);

      const html = generatePaymentInformationTemplate(newSubscription!);
      await sendEmail(
        [newSubscription.Attendee.email],
        `Benvenuto ${newSubscription.Attendee.firstname}`,
        html,
        "",
        [
          {
            filename: "qrcode.png",
            content: qrcode,
            contentType: "images/png",
            contentDisposition: "attachment",
            cid: "qrcode",
          },
        ],
      );

      sendSuccess(
        res,
        201,
        newSubscription,
        "Successfully subscribed to event!",
      );

    } catch (error) {
      if (isError(error)) {
        if (error.message.includes("email")) {
          return sendError(res, 409, error.message);
        }
        if (error.message.includes("phone")) {
          return sendError(res, 409, error.message);
        }
        if (error.message.includes("plate")) {
          return sendError(res, 409, error.message);
        }

        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  };

  async isSubscriptionValid(
    _event: Prisma.EventCreateInput,
    _event_id: number,
    _car_id: number,
    _package_id: number,
  ): Promise<{ isValid: boolean; error?: string }> {
    if (
      _event.max_attendees &&
      _event.max_attendees > 0 &&
      (await subscriptionServices.countSubscribers(_event_id)) + 1 >
      _event.max_attendees
    ) {
      return {
        isValid: false,
        error: `Subscription for ${_event.title} is full. Maximum ${_event.max_attendees} participants reached.`,
      };
    }

    if (await subscriptionServices.isCarAlreadySubscribed(_event_id, _car_id)) {
      return {
        isValid: false,
        error: "The car is already registered.",
      };
    }

    return { isValid: true };
  }

  async getSubscriptionUsingHash(req: Request, res: Response) {
    const subscription_hash = req.body.subscription_hash;

    try {
      if (!subscription_hash) {
        return sendError(
          res,
          404,
          `Invalid request. Some required fields are missing.`,
        );
      }

      const subscription =
        await subscriptionServices.getSubscriptionUsingHash(subscription_hash);

      if (!subscription) {
        return sendError(res, 404, `Subscription not found.`);
      }

      return sendSuccess(
        res,
        200,
        subscription,
        "Subscription retrieved successfully",
      );
    } catch (error: any) {
      if (isError(error)) {
        sendError(res, 500, error.message);
      } else {
        sendError(res, 500, "Internal server error.");
      }
    }
  }
}

export default new SubscriptionController();
