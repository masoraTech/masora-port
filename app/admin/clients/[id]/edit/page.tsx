import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import ClientForm from "../../ClientForm";

export const dynamic = "force-dynamic";

export default async function EditClient({ params }: { params: { id: string } }) {
  await requireAdmin();
  const client = await db.client.findUnique({
    where: { id: Number(params.id) || 0 },
    select: { id: true, name: true, slug: true, logoUrl: true, tagline: true, description: true, services: true, website: true, active: true },
  });
  if (!client) notFound();
  return (
    <main className="admin admin-clients">
      <Link href="/admin/clients">← Retour aux clients</Link>
      <h1>Modifier {client.name}</h1>
      <ClientForm client={client} />
    </main>
  );
}
