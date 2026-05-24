import express from "express";

import { authMiddleware } from "../../../middleware/authentication.middleware";
import { tenantMiddleware } from "../../../middleware/tenantMiddleware";
import { allowRoles } from "../../../middleware/authorization.middleware";
import { createRole, deleteRole, getRoles, updateRole } from "../controllers/roleController";



const router = express.Router();

router.post("/", authMiddleware, tenantMiddleware, allowRoles("admin"), createRole);

router.get("/", authMiddleware, tenantMiddleware, allowRoles("admin"), getRoles);

router.put("/:id", authMiddleware, tenantMiddleware, allowRoles("admin"), updateRole);

router.delete("/:id", authMiddleware, tenantMiddleware, allowRoles("admin"), deleteRole);

export default router;