import "./admin.css";
import Link from "next/link";
import { getAdminSession } from "@/lib/auth";
import { logout } from "./actions";
import SessionTimer from "./SessionTimer";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  return (
    <>
      {session && <SessionTimer expiresAt={session.expiresAt} />}
      <header className="adm">
        <Link className="adm-brand" href="/" aria-label="Masora Technologies, voir le site">
          <img src="/masora-symbole-sombre.svg" alt="" />
          <span>Masora <b>Admin</b></span>
        </Link>
        {session && (
          <>
            <nav className="adm-nav" aria-label="Navigation du tableau de bord">
              <Link href="/admin">Tableau de bord</Link>
              <Link href="/admin#messages">Contacts</Link>
              <Link href="/admin/clients">Clients</Link>
            </nav>
            <div className="adm-actions">
              <Link className="adm-site-link" href="/">Voir le site <span aria-hidden="true">↗</span></Link>
              <form action={logout}><button className="lnk">Déconnexion</button></form>
            </div>
          </>
        )}
      </header>
      {children}
    </>
  );
}
