import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Admin() {
  await requireAdmin();
  const [clients, categoryCount, messages] = await Promise.all([
    db.client.findMany({ select: { active: true } }),
    db.category.count(),
    db.message.findMany({ orderBy: { createdAt: "desc" } }),
  ]);
  const published = clients.filter((client) => client.active).length;
  return (
    <main className="admin">
      <section className="admin-dashboard" aria-labelledby="dashboard-title">
        <div className="admin-dashboard-heading">
          <div>
            <span className="admin-eyebrow">MASORA TECHNOLOGIES · ADMINISTRATION</span>
            <h1 id="dashboard-title">Tableau de bord</h1>
            <p>Gérez vos clients et retrouvez les demandes envoyées depuis le site.</p>
          </div>
          <Link className="admin-primary-link" href="/admin/clients/new">Ajouter un client <span aria-hidden="true">+</span></Link>
        </div>
        <div className="admin-stats" aria-label="Résumé de l’activité">
          <Link className="admin-stat" href="/admin/clients">
            <span className="admin-stat-label">Clients en ligne</span>
            <strong>{published}</strong>
            <span className="admin-stat-detail">sur {clients.length} au total</span>
          </Link>
          <Link className="admin-stat" href="/admin/clients">
            <span className="admin-stat-label">Clients masqués</span>
            <strong>{clients.length - published}</strong>
            <span className="admin-stat-detail">invisibles sur le site</span>
          </Link>
          <a className="admin-stat" href="#messages">
            <span className="admin-stat-label">Demandes de contact</span>
            <strong>{messages.length}</strong>
            <span className="admin-stat-detail">messages reçus</span>
          </a>
          <div className="admin-stat">
            <span className="admin-stat-label">Expertises</span>
            <strong>{categoryCount}</strong>
            <span className="admin-stat-detail">catégories disponibles</span>
          </div>
        </div>
      </section>

      <section className="admin-section admin-messages" id="messages" aria-labelledby="messages-title">
        <div className="admin-section-heading">
          <div>
            <span className="admin-eyebrow">BOÎTE DE RÉCEPTION</span>
            <h2 id="messages-title">Messages de contact</h2>
            <p>Consultez les demandes et répondez directement depuis votre messagerie.</p>
          </div>
          <span className="message-count">{messages.length} {messages.length === 1 ? "message" : "messages"}</span>
        </div>
        {messages.length === 0 ? (
          <div className="messages-empty">
            <span className="messages-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
            </span>
            <b>Aucun message pour le moment</b>
            <p>Les demandes envoyées depuis le formulaire de contact apparaîtront ici.</p>
          </div>
        ) : (
          <div className="messages-list">
            {messages.map((message) => (
              <article className="message-card" key={message.id}>
                <div className="message-header">
                  <div className="message-sender">
                    <span className="message-avatar" aria-hidden="true">{message.name.trim().charAt(0).toUpperCase() || "?"}</span>
                    <div>
                      <h3>{message.name}</h3>
                      <a href={`mailto:${message.email}`}>{message.email}</a>
                    </div>
                  </div>
                  <div className="message-actions">
                    <time dateTime={message.createdAt.toISOString()}>
                      {message.createdAt.toLocaleString("fr-FR", {
                        dateStyle: "long",
                        timeStyle: "short",
                        timeZone: "Europe/Paris",
                      })}
                    </time>
                    <a className="message-reply" href={`mailto:${message.email}?subject=${encodeURIComponent("Votre demande à Masora Technologies")}`}>
                      Répondre <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <p className="message-body">{message.body}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
