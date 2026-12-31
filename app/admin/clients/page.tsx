import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import ClientList from "./ClientList";

export const dynamic = "force-dynamic";

const MESSAGES: Record<string, string> = {
  created: "Client ajouté.",
  updated: "Modifications enregistrées.",
  deleted: "Client supprimé.",
  shown: "Client affiché sur le site.",
  hidden: "Client masqué du site.",
};

export default async function AdminClients({ searchParams }: { searchParams: { ok?: string } }) {
  await requireAdmin();
  const clients = await db.client.findMany({
    orderBy: [{ position: "asc" }, { id: "asc" }],
    select: { id: true, name: true, slug: true, logoUrl: true, tagline: true, active: true },
  });
  const message = searchParams.ok ? MESSAGES[searchParams.ok] : undefined;
  return (
    <main className="admin admin-clients">
      <section className="admin-section" aria-labelledby="clients-title">
        <div className="admin-dashboard-heading">
          <div>
            <span className="admin-eyebrow">NOS CLIENTS</span>
            <h1 id="clients-title">Gestion des clients</h1>
            <p>L’ordre de cette liste est celui de la bande défilante et de la page « Nos clients ».</p>
          </div>
          <Link className="admin-primary-link" href="/admin/clients/new">Ajouter un client</Link>
        </div>
        {clients.length === 0 ? (
          <>
          {message && <p className="okmsg" role="status">{message}</p>}
          <div className="messages-empty">
            <b>Aucun client pour le moment</b>
            <p>Ajoutez votre premier client : la section apparaîtra alors sur le site.</p>
          </div>
          </>
        ) : (
          <ClientList clients={clients} message={message} />
        )}
      </section>
    </main>
  );
}
