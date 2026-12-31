"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { COOKIE, SESSION_MAX_AGE, createSessionToken } from "@/lib/session";

export async function login(fd: FormData) {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const admin = await db.admin.findUnique({ where: { email }, select: { id: true, passwordHash: true } });
  if (!admin || !(await verifyPassword(password, admin.passwordHash))) {
    redirect("/admin/login?error=1");
  }

  cookies().set(COOKIE, await createSessionToken(admin.id), {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: SESSION_MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });
  redirect("/admin");
}

export async function logout() {
  cookies().delete(COOKIE);
  redirect("/admin/login");
}
