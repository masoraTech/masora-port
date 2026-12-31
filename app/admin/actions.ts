"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { COOKIE, SESSION_MAX_AGE, sessionToken } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";

export async function login(fd: FormData) {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const admin = await db.admin.findUnique({ where: { email } });
  if (!admin || !(await verifyPassword(password, admin.passwordHash))) {
    redirect("/admin/login?error=1");
  }

  cookies().set(COOKIE, sessionToken(admin.id), {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: SESSION_MAX_AGE,
    secure: process.env.NODE_ENV === "production" && process.env.COOKIE_SECURE !== "false",
  });
  redirect("/admin");
}

export async function logout() {
  cookies().delete(COOKIE);
  redirect("/admin/login");
}
