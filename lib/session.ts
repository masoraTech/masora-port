import { SignJWT } from "jose/jwt/sign";
import { jwtVerify } from "jose/jwt/verify";

// Partagé par le middleware (edge) et le serveur : ne rien importer de Node ici.
export const COOKIE = "admin_session";
export const SESSION_MAX_AGE = 20 * 60; // 20 minutes, sans prolongation

const ALGORITHM = "HS256";
const ISSUER = "masora";
const AUDIENCE = "masora-admin";

export type AdminSession = { adminId: number; expiresAt: number };

function secretKey() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) throw new Error("JWT_SECRET must contain at least 32 characters");
  return new TextEncoder().encode(secret);
}

export function createSessionToken(adminId: number) {
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT()
    .setProtectedHeader({ alg: ALGORITHM, typ: "JWT" })
    .setSubject(String(adminId))
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt(now)
    .setExpirationTime(now + SESSION_MAX_AGE)
    .sign(secretKey());
}

// null = jeton absent, falsifié ou expiré
export async function readSessionToken(token: string | undefined): Promise<AdminSession | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), {
      algorithms: [ALGORITHM],
      issuer: ISSUER,
      audience: AUDIENCE,
      requiredClaims: ["sub", "iat", "exp"],
    });
    // Un jeton prévu pour durer plus de 20 minutes n’est jamais accepté.
    if (payload.exp! - payload.iat! > SESSION_MAX_AGE) return null;
    const adminId = Number(payload.sub);
    return Number.isInteger(adminId) && adminId > 0 ? { adminId, expiresAt: payload.exp! } : null;
  } catch {
    return null;
  }
}
