"use server";
import path from "path";
import { redirect } from "next/navigation";
import { revalidatePath, revalidateTag } from "next/cache";
import { Prisma } from "@prisma/client";
import { requireAdmin } from "@/lib/auth";
import { LOGO_EXTENSIONS, LOGO_MAX_BYTES } from "@/lib/client-types";
import { db } from "@/lib/db";
import { PORTFOLIO_TAG } from "@/lib/queries";
import { slugify } from "@/lib/slug";
import { removeFile, saveFiles } from "@/lib/upload";

export type ClientFormState = {
  errors: { name?: string; slug?: string; logo?: string; website?: string; form?: string };
};

const LIST = "/admin/clients";

function refresh() {
  revalidateTag(PORTFOLIO_TAG);
  revalidatePath("/", "layout");
}

const text = (fd: FormData, name: string, max: number) =>
  String(fd.get(name) ?? "").replace(/\r\n/g, "\n").trim().slice(0, max);

// null = adresse invalide
function parseWebsite(value: string) {
  if (!value) return "";
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".") ? url.href.replace(/\/$/, "") : null;
  } catch {
    return null;
  }
}

async function freeSlug(base: string, id: number) {
  for (let n = 1; ; n += 1) {
    const slug = n === 1 ? base : `${base}-${n}`;
    const taken = await db.client.findFirst({ where: { slug, id: { not: id } }, select: { id: true } });
    if (!taken) return slug;
  }
}

export async function saveClient(_: ClientFormState, fd: FormData): Promise<ClientFormState> {
  await requireAdmin();
  const errors: ClientFormState["errors"] = {};
  const id = Number(fd.get("id")) || 0;
  const existing = id ? await db.client.findUnique({ where: { id } }) : null;
  if (id && !existing) return { errors: { form: "Ce client n’existe plus. Revenez à la liste." } };

  const name = text(fd, "name", 120);
  if (!name) errors.name = "Indiquez le nom de l’entreprise.";

  const typedSlug = text(fd, "slug", 120);
  let slug = slugify(typedSlug || name);
  if (!slug) {
    if (name || typedSlug) errors.slug = "L’adresse doit contenir au moins une lettre ou un chiffre.";
  } else if (typedSlug) {
    if ((await freeSlug(slug, id)) !== slug) errors.slug = "Cette adresse est déjà utilisée par un autre client.";
  } else {
    slug = await freeSlug(slug, id);
  }

  const website = parseWebsite(text(fd, "website", 300));
  if (website === null) errors.website = "Cette adresse n’est pas valide. Exemple : https://www.exemple.com";

  const file = fd.get("logo");
  const logo = file instanceof File && file.size ? file : null;
  if (!logo && !existing) errors.logo = "Ajoutez le logo du client.";
  if (logo) {
    const extension = path.extname(logo.name).toLowerCase();
    if (!logo.type.startsWith("image/") || !LOGO_EXTENSIONS.includes(extension)) {
      errors.logo = "Format non accepté. Utilisez une image PNG, JPG, WebP, GIF ou AVIF.";
    } else if (logo.size > LOGO_MAX_BYTES) {
      errors.logo = "Ce logo dépasse 4 Mo. Choisissez une image plus légère.";
    }
  }
  if (Object.keys(errors).length) return { errors };

  const newLogo = logo ? (await saveFiles([logo]))[0] : null;
  const data = {
    name,
    slug,
    tagline: text(fd, "tagline", 160),
    description: text(fd, "description", 10_000),
    services: fd.getAll("services").map((service) => String(service).trim().slice(0, 160)).filter(Boolean).slice(0, 50),
    website: website || null,
    active: fd.get("active") === "on",
    ...(newLogo ? { logoUrl: newLogo } : {}),
  };

  try {
    if (existing) {
      await db.client.update({ where: { id }, data });
    } else {
      const last = await db.client.aggregate({ _max: { position: true } });
      await db.client.create({ data: { ...data, logoUrl: newLogo!, position: (last._max.position ?? -1) + 1 } });
    }
  } catch (error) {
    if (newLogo) await removeFile(newLogo);
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { errors: { slug: "Cette adresse est déjà utilisée par un autre client." } };
    }
    throw error;
  }
  if (existing && newLogo) await removeFile(existing.logoUrl);
  refresh();
  redirect(`${LIST}?ok=${existing ? "updated" : "created"}`);
}

export async function toggleClient(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id")) || 0;
  const client = await db.client.findUnique({ where: { id } });
  if (!client) redirect(LIST);
  await db.client.update({ where: { id }, data: { active: !client.active } });
  refresh();
  redirect(`${LIST}?ok=${client.active ? "hidden" : "shown"}`);
}

export async function deleteClient(fd: FormData) {
  await requireAdmin();
  const id = Number(fd.get("id")) || 0;
  const client = await db.client.findUnique({ where: { id } });
  if (!client) redirect(LIST);
  await db.client.delete({ where: { id } });
  await removeFile(client.logoUrl);
  refresh();
  redirect(`${LIST}?ok=deleted`);
}

export async function reorderClients(ids: number[]) {
  await requireAdmin();
  if (!Array.isArray(ids) || !ids.every(Number.isInteger)) return;
  await db.$transaction(ids.map((id, position) => db.client.updateMany({ where: { id }, data: { position } })));
  refresh();
}
