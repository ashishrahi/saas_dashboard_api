import { Request, Response, NextFunction } from "express";

/**
 * Optional tenant hint for future use. Does not require subdomain or headers.
 * JWT `tenantId` remains the source of truth for authenticated requests.
 */
export const tenantMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  const fromHeader = req.header("X-Tenant-Id");
  if (fromHeader) {
    req.tenant = fromHeader;
  }
  next();
};
