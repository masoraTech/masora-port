import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, readSessionToken } from "@/lib/session";

export const getAdminSession = () => readSessionToken(cookies().get(COOKIE)?.value);

export const isAdmin = async () => (await getAdminSession()) !== null;

// À appeler en premier dans chaque page et chaque action admin.
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login?expired=1");
}
