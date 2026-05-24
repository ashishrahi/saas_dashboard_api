import express from "express";
import { auditController } from "../controllers/index";

const router = express.Router();


router.get("/", auditController.getAuditLogsController);

router.get("/entity/:entityName", auditController.getAuditLogsByEntityController);

router.get("/:id", auditController.getAuditLogDetailController);


export default router;