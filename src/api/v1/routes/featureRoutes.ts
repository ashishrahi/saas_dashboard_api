import express from "express";
import { featuresController} from "../controllers/index";

const router = express.Router();

router.post("/",  featuresController.createFeaturesController);
router.get("/",  featuresController.getFeaturesController);
router.get("/:id", featuresController.detailsFeaturesController);
router.put("/:id", featuresController.updateFeaturesController);
router.delete("/:id",  featuresController.deleteFeaturesController);

export default router;
