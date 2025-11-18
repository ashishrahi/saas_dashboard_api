import express from "express";
import { planController } from "../controllers/index";

const router = express.Router();

router.post("/", planController.createPlanController);
router.get("/", planController.getPlansController);
router.get("/:id", planController.detailsPlanController);
router.put("/:id", planController.updatePlanController);
router.delete("/:id", planController.deletePlanController);

export default router;
