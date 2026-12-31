import { PrismaClient } from "@prisma/client";
import { hashPassword, verifyPassword } from "../lib/password";

// Lancé avant chaque publication (netlify.toml) : le compte ADMIN_EMAIL reçoit
// le mot de passe ADMIN_PASSWORD. Rien d'autre n'est modifié dans la base.
const db = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.warn("Admin account unchanged: ADMIN_EMAIL or ADMIN_PASSWORD is not set.");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("ADMIN_EMAIL is not a valid email address");
  if (password.length < 12) throw new Error("ADMIN_PASSWORD must contain at least 12 characters");

  const admin = await db.admin.findUnique({ where: { email } });
  if (admin && (await verifyPassword(password, admin.passwordHash))) {
    console.log("Admin password already up to date.");
  } else {
    const passwordHash = await hashPassword(password);
    await db.admin.upsert({ where: { email }, update: { passwordHash }, create: { email, passwordHash } });
    console.log(admin ? "Admin password updated." : "Admin account created.");
  }

  // Un ancien compte garde son ancien mot de passe : le signaler, sans le supprimer
  const others = await db.admin.count({ where: { email: { not: email } } });
  if (others) console.warn(`Warning: ${others} other admin account(s) can still sign in.`);
}

main()
  .catch((error: unknown) => {
    console.error("Admin sync failed:", error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
