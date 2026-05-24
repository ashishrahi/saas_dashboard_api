import express from "express";
import { subCategoryController } from "../controllers/index";

const router = express.Router();

router.post("/", subCategoryController.createSubCategoryController);
router.get("/", subCategoryController.getSubCategoriesController);
router.get("/:id", subCategoryController.getSubCategoryDetailsController);
router.put("/:id", subCategoryController.updateSubCategoryController);
router.delete("/:id", subCategoryController.deleteSubCategoryController);

export default router;

