import Link from "next/link";
import ClientForm from "../ClientForm";

export default function NewClient() {
  return (
    <main className="admin admin-clients">
      <Link href="/admin/clients">← Retour aux clients</Link>
      <h1>Ajouter un client</h1>
      <ClientForm />
    </main>
  );
}
