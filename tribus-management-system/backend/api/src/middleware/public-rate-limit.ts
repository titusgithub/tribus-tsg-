import type { RequestHandler } from "express";

function createRateLimit(maxRequests: number, windowMs: number, message: string): RequestHandler {
  const requests = new Map<string, { count: number; resetAt: number }>();

  return (req, res, next) => {
    const now = Date.now();
    const clientIp = req.ip || "unknown";
    let entry = requests.get(clientIp);

    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      requests.set(clientIp, entry);
    }

    for (const [ip, limit] of requests) {
      if (limit.resetAt <= now) {
        requests.delete(ip);
      }
    }

    entry.count += 1;
    if (entry.count > maxRequests) {
      res.setHeader("Retry-After", String(Math.ceil((entry.resetAt - now) / 1000)));
      res.status(429).json({ message });
      return;
    }

    next();
  };
}

export const publicSubmissionRateLimit = createRateLimit(
  5,
  15 * 60 * 1000,
  "Too many submissions. Please try again later."
);

export const loginRateLimit = createRateLimit(
  10,
  15 * 60 * 1000,
  "Too many sign-in attempts. Please try again later."
);
