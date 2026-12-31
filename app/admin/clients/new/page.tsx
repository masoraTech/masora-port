import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import ClientForm from "../ClientForm";

export const dynamic = "force-dynamic";

export default async function NewClient() {
  await requireAdmin();
  return (
    <main className="admin admin-clients">
      <Link href="/admin/clients">← Retour aux clients</Link>
      <h1>Ajouter un client</h1>
      <ClientForm />
    </main>
  );
}
