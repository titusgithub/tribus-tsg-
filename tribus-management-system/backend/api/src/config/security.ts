import jwt from "jsonwebtoken";

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < 40) {
    throw new Error("JWT_SECRET is missing or too short.");
  }

  return secret;
}

export function createAccessToken(userId: string): string {
  return jwt.sign(
    { sub: userId },
    getJwtSecret(),
    { expiresIn: "15m" }
  );
}

export function verifyAccessToken(token: string): string {
  const payload = jwt.verify(token, getJwtSecret());

  if (typeof payload === "string" || typeof payload.sub !== "string") {
    throw new Error("Invalid access token.");
  }

  return payload.sub;
}
