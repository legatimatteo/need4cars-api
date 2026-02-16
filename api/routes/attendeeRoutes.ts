import express from "express";
import attendeeController from "../controllers/attendeeController";

const router = express.Router();

/**
 * @route GET /attendees
 * @description Get all attendees
 * @access Admin
 */
router.get("/", attendeeController.getAllAttendees);

/**
 * @route GET /attendees/:id
 * @description Get attendee by email
 * @access Admin
 */
router.get("/:email", attendeeController.getAttendeeByEmail);

/**
 * @route POST /attendees
 * @description Create new attendee
 * @access Public
 */
router.post("/", attendeeController.createAttendee);

/**
 * @route DELETE /attendees/:id
 * @description Delete attendee by ID
 * @access Admin
 */
// router.delete("/:id", attendeeController.deleteAttendee);

/**
 * @route PATCH /attendees/update
 * @description Update attendee by ID or email
 * @access Public
 */
router.patch("/update", attendeeController.updateAttendee);

export default router;
