import express from "express";
import {
  createPermission,
  getPermissions,
  deletePermission,
} from "../controllers/permissionController";
import { allowRoles } from "../../../middleware/authorization.middleware";
import { authMiddleware } from "../../../middleware/authentication.middleware";


const router = express.Router();

// only super admin
router.post("/", authMiddleware, allowRoles("admin"), createPermission);

router.get("/", authMiddleware, allowRoles("admin"), getPermissions);

router.delete("/:id", authMiddleware, allowRoles("admin"), deletePermission);

export default router;