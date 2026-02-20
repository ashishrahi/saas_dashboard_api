import express from "express";
import { contactController } from "../controllers/index";

const router = express.Router();

// Create new contact (form submission)
router.post("/", contactController.createContactController);

// Get all contacts
router.get("/", contactController.getContactsController);

// Get single contact by ID
router.get("/:id", contactController.detailsContactController);

// Update contact (optional - usually for admin status update)
router.put("/:id", contactController.updateContactController);

// Delete contact
router.delete("/:id", contactController.deleteContactController);

export default router;