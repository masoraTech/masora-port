"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import ConfirmButton from "@/components/ConfirmButton";
import type { ClientSummary } from "@/lib/client-types";
import { deleteClient, reorderClients, toggleClient } from "./actions";

type Row = ClientSummary & { active: boolean };

export default function ClientList({ clients, message }: { clients: Row[]; message?: string }) {
  const [rows, setRows] = useState(clients);
  const [dragged, setDragged] = useState<number | null>(null);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, startTransition] = useTransition();
  const shown = status ?? (message ? { ok: true, text: message } : null);
  const latest = useRef(rows);
  latest.current = rows;

  useEffect(() => setRows(clients), [clients]);

  const commit = (next: Row[]) => {
    if (next.every((row, index) => row.id === clients[index]?.id)) return;
    setRows(next);
    startTransition(async () => {
      try {
        await reorderClients(next.map((row) => row.id));
        setStatus({ ok: true, text: "Nouvel ordre enregistré." });
      } catch {
        setRows(clients);
        setStatus({ ok: false, text: "L’ordre n’a pas pu être enregistré. Réessayez." });
      }
    });
  };

  const moved = (from: number, to: number) => {
    const next = [...latest.current];
    next.splice(to, 0, ...next.splice(from, 1));
    return next;
  };

  return (
    <>
      <p className={shown ? (shown.ok ? "okmsg" : "errmsg") : "sr-only"} role="status">{shown?.text}</p>
      <div className="tw">
        <table className="client-table" aria-busy={pending}>
          <thead><tr><th>Ordre</th><th>Logo</th><th>Client</th><th>Publication</th><th>Actions</th></tr></thead>
          <tbody>
            {rows.map((client, index) => (
              <tr
                key={client.id}
                className={dragged === client.id ? "is-dragged" : undefined}
                onDragOver={(event) => {
                  if (dragged === null) return;
                  event.preventDefault();
                  const from = latest.current.findIndex((row) => row.id === dragged);
                  if (from === index) return;
                  // On attend le milieu de la ligne pour éviter les allers-retours.
                  const box = event.currentTarget.getBoundingClientRect();
                  const below = event.clientY > box.top + box.height / 2;
                  if (from < index ? below : !below) setRows(moved(from, index));
                }}
                onDrop={(event) => event.preventDefault()}
              >
                <td>
                  <div className="order">
                    <span
                      className="grip"
                      draggable={!pending}
                      title="Glisser pour réordonner"
                      aria-hidden="true"
                      onDragStart={(event) => {
                        const row = event.currentTarget.closest("tr");
                        event.dataTransfer.effectAllowed = "move";
                        event.dataTransfer.setData("text/plain", client.name);
                        if (row) event.dataTransfer.setDragImage(row, 20, 20);
                        setStatus(null);
                        setDragged(client.id);
                      }}
                      onDragEnd={(event) => {
                        setDragged(null);
                        if (event.dataTransfer.dropEffect === "none") setRows(clients);
                        else commit(latest.current);
                      }}
                    ><i /><i /><i /><i /><i /><i /></span>
                    <button type="button" className="ic" disabled={pending || index === 0} aria-label={`Monter ${client.name}`} onClick={() => commit(moved(index, index - 1))}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
                    </button>
                    <button type="button" className="ic" disabled={pending || index === rows.length - 1} aria-label={`Descendre ${client.name}`} onClick={() => commit(moved(index, index + 1))}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                  </div>
                </td>
                <td><img className="client-thumb" src={client.logoUrl} alt="" draggable={false} /></td>
                <td><b>{client.name}</b><br /><span className="mute">{client.tagline || `/clients/${client.slug}`}</span></td>
                <td>
                  <form action={toggleClient} onSubmit={() => setStatus(null)}>
                    <input type="hidden" name="id" value={client.id} />
                    <button className={`sw ${client.active ? "on" : ""}`} role="switch" aria-checked={client.active} aria-label={`Afficher ${client.name} sur le site`} />
                    <span className="admin-project-status">{client.active ? "En ligne" : "Masqué"}</span>
                  </form>
                </td>
                <td>
                  <div className="acts">
                    <Link className="ic" href={`/clients/${client.slug}`} aria-label={`Voir ${client.name}`} title="Voir la page">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" /><circle cx="12" cy="12" r="2.5" /></svg>
                    </Link>
                    <Link className="ic" href={`/admin/clients/${client.id}/edit`} aria-label={`Modifier ${client.name}`} title="Modifier">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l4.2-.9L19.2 8a2.1 2.1 0 0 0-3-3L5.2 16.1 4 20Z" /></svg>
                    </Link>
                    <form action={deleteClient} onSubmit={() => setStatus(null)}>
                      <input type="hidden" name="id" value={client.id} />
                      <ConfirmButton message={`Supprimer définitivement ${client.name} ? Sa page et son logo seront effacés.`} label={`Supprimer ${client.name}`}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" /></svg>
                      </ConfirmButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
