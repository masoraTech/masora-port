import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import ClientPage from "@/components/ClientPage";
import { isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

type Props = { params: { slug: string } };

const getVisibleClient = cache(async (slug: string) => {
  const client = await db.client.findUnique({ where: { slug } });
  return client && (client.active || (await isAdmin())) ? client : null;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const client = await getVisibleClient(params.slug);
  if (!client) return {};
  return { title: `${client.name} | Clients de Masora Technologies`, description: client.tagline || undefined };
}

export default async function Page({ params }: Props) {
  const client = await getVisibleClient(params.slug);
  if (!client) notFound();
  return <ClientPage client={client} />;
}
