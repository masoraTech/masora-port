import Link from "next/link";
import type { ClientSummary } from "@/lib/client-types";

// Nombre minimal de cases par moitié : couvre un écran de plus de 3 000 px,
// même avec un seul client. La piste contient deux moitiés identiques et
// avance d'exactement une moitié, la boucle n'a donc pas de jointure visible.
const MIN_CELLS = 12;
const SECONDS_PER_CELL = 7;

export default function ClientCarousel({ clients }: { clients: ClientSummary[] }) {
  if (!clients.length) return null;
  const copies = Math.ceil(MIN_CELLS / clients.length);
  const half = copies * clients.length;

  return (
    <div className="client-window">
      <div className="client-track" style={{ animationDuration: `${half * SECONDS_PER_CELL}s` }}>
        {Array.from({ length: copies * 2 }, (_, copy) => (
          // Seule la première série est annoncée et atteignable au clavier.
          <ul key={copy} aria-hidden={copy > 0 || undefined} className={copy > 0 ? "is-copy" : undefined}>
            {clients.map((client) => (
              <li key={client.id}>
                <Link href={`/clients/${client.slug}`} className="client-cell" tabIndex={copy > 0 ? -1 : undefined} prefetch={copy > 0 ? false : undefined} draggable={false}>
                  <span className="client-logo"><img src={client.logoUrl} alt={client.name} draggable={false} /></span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
