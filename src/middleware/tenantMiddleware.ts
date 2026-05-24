import { Request, Response, NextFunction } from "express";

/**
 * Resolves a tenant key from the Host header (subdomain) or dev fallbacks.
 * For local development, `localhost` / `127.0.0.1` are allowed: use
 * `X-Tenant-Id` or `process.env.DEV_TENANT_ID` when you need a default.
 */
export const tenantMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const host = req.headers.host;

  if (!host) {
    return res.status(400).json({ message: "Host not found" });
  }

  const isLocal =
    host.startsWith("localhost") || host.startsWith("127.0.0.1");

  if (isLocal) {
    const fromHeader = req.header("X-Tenant-Id");
    const fallback = process.env.DEV_TENANT_ID;
    const tenant = fromHeader || fallback;
    if (tenant) {
      req.tenant = tenant;
    }
    return next();
  }

  const tenant = host.split(".")[0];

  if (!tenant) {
    return res.status(400).json({ message: "Invalid tenant" });
  }

  req.tenant = tenant;

  next();
};