import { IAudit } from "../../../types/IAudit";
import { AuditRepository } from "../repository";
import { MESSAGES } from "../../../messages/messages";
import { ApiError } from "../../../utilis/AppError";

/**
 * Get All Audit Logs
 */
export const getAuditLogsService = async (
  query: Partial<IAudit> = {},
) => {
  const logs = await AuditRepository.findAuditLogs(query);

  return {
    message: MESSAGES.AUDIT.FETCH_SUCCESS,
    data: logs,
  };
};


/**
 * Get Audit Logs By Entity Name
 */
export const getAuditLogsByEntityService = async (
  entityName: string,
) => {
  const logs = await AuditRepository.findAuditLogs({ entityName });

  if (!logs || logs.length === 0) {
    throw new ApiError("No audit logs found for this entity", 404);
  }

  return {
    message: MESSAGES.AUDIT.FETCH_SUCCESS,
    data: logs,
  };
};


/**
 * Get Single Audit Log Detail
 */
export const getAuditLogDetailService = async (
  id: string,
) => {
  const log = await AuditRepository.findAuditById(id);

  if (!log) {
    throw new ApiError("Audit log not found", 404);
  }

  return {
    message: MESSAGES.AUDIT.FETCH_SUCCESS,
    data: log,
  };
};