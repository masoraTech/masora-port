import Link from "next/link";
import ClientCard from "@/components/ClientCard";
import { getClients } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Nos clients | Masora Technologies",
  description: "Les entreprises qui font confiance à Masora Technologies.",
};

export default async function Clients() {
  const clients = await getClients();
  return (
    <main className="clients-page">
      <div className="breadcrumbs"><Link href="/">Accueil</Link><span>/</span><b>Nos clients</b></div>
      <h1>Nos <span className="wide">clients</span><i className="stop" aria-hidden="true" /></h1>
      <div className="clients-grid">
        {clients.length === 0 && <p className="empty">Aucun client pour le moment.</p>}
        {clients.map((client) => <ClientCard key={client.id} client={client} />)}
      </div>
    </main>
  );
}
