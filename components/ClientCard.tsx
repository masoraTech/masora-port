import Link from "next/link";
import type { ClientSummary } from "@/lib/client-types";

export default function ClientCard({ client }: { client: ClientSummary }) {
  return (
    <Link href={`/clients/${client.slug}`} className="client-card">
      <span className="client-logo"><img src={client.logoUrl} alt="" loading="lazy" decoding="async" /></span>
      <h2>{client.name}</h2>
      {client.tagline && <p>{client.tagline}</p>}
    </Link>
  );
}
