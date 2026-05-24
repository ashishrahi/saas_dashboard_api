import express from "express";
import { categoriesController } from "../controllers/index";

const router = express.Router();

router.post("/", categoriesController.createCategoryController);
router.get("/", categoriesController.getCategoriesController);
router.get("/:id", categoriesController.getCategoryDetailsController);
router.put("/:id", categoriesController.updateCategoryController);
router.delete("/:id", categoriesController.deleteCategoryController);


export default router;
