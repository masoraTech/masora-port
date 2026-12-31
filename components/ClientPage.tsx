import Link from "next/link";
import RichText from "@/components/RichText";
import type { ClientDetails } from "@/lib/client-types";

export default function ClientPage({ client }: { client: ClientDetails }) {
  return (
    <main className="project-page client-page">
      <header className="project-heading">
        <Link href="/clients" className="project-back">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7" /></svg>
          Tous les clients
        </Link>
        <h1>{client.name}</h1>
      </header>
      <div className="client-panel">
        <img src={client.logoUrl} alt={`Logo ${client.name}`} />
      </div>

      <section className="project-details">
        <div className="project-description">
          {client.description
            ? <RichText text={client.description} />
            : client.tagline && <RichText text={client.tagline} />}
        </div>
        <aside className="project-facts">
          {client.website && (
            <div>
              <span className="project-fact-label">Site web</span>
              <a className="client-site" href={client.website} target="_blank" rel="noopener noreferrer">
                {client.website.replace(/^https?:\/\/(www\.)?/, "")}
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            </div>
          )}
          {!client.active && <span className="mute">Client masqué, visible uniquement par vous.</span>}
        </aside>
      </section>

      {client.services.length > 0 && (
        <section className="client-services" aria-labelledby="client-services-title">
          <h2 id="client-services-title">Services et spécialités</h2>
          <ul>
            {client.services.map((service) => <li key={service}>{service}</li>)}
          </ul>
        </section>
      )}
    </main>
  );
}
