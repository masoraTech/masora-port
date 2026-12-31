import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import type { ClientSummary } from "@/lib/client-types";

// Public site data is cached so page changes don't wait on the database.
// Admin actions call revalidateTag(PORTFOLIO_TAG) after every change, and the
// cache also refreshes on its own after REVALIDATE_SECONDS.
export const PORTFOLIO_TAG = "portfolio";
const REVALIDATE_SECONDS = 300;
const options = { tags: [PORTFOLIO_TAG], revalidate: REVALIDATE_SECONDS };

export const getCategories = unstable_cache(
  async () => {
    const categories = await db.category.findMany({
      orderBy: { id: "asc" },
    });
    return categories.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
    }));
  },
  ["categories"],
  options,
);

export const getClients = unstable_cache(
  async (): Promise<ClientSummary[]> =>
    db.client.findMany({
      where: { active: true },
      orderBy: [{ position: "asc" }, { id: "asc" }],
      select: { id: true, name: true, slug: true, logoUrl: true, tagline: true },
    }),
  ["clients"],
  options,
);
