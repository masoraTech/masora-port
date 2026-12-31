import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../lib/password";

const db = new PrismaClient();

const cats = [
  ["Développement mobile", "developpement-mobile"],
  ["Création de sites web", "creation-de-sites-web"],
  ["Applications web", "applications-web"],
  ["Solutions ERP", "solutions-erp"],
  ["E-commerce", "e-commerce"],
];

const clients = [
  {
    name: "HALF",
    slug: "half",
    logoUrl: "/clients/half.png",
    tagline: "Spécialiste des accessoires sanitaires",
    description:
      "HALF est une société Tunisienne spécialiste des accessoires sanitaires. HALF est une société d'importation et d'équipement tous produits de bâtiment.",
    services: [],
    website: "https://www.half.com.tn",
    position: 0,
  },
  {
    name: "AUXILIIS-PINGERE",
    slug: "auxiliis-pingere",
    logoUrl: "/clients/auxiliis-pingere.png",
    tagline: "Travaux de bâtiments neufs et rénovation générale",
    description: [
      "Créée en 2009 par Monsieur Fabrice Marques après avoir acquis une large expérience de 35 ans dans le domaine du bâtiment, AUXILIIS-PINGERE est une entreprise spécialisée dans les travaux de bâtiments neuf et rénovation générale.",
      "## Personnel",
      "Chez Auxiliis Pingere, nous sommes fiers de notre équipe dévouée et talentueuse. Chaque membre de notre personnel apporte une expertise unique et un engagement inébranlable à fournir les meilleurs services à nos clients.",
    ].join("\n\n"),
    services: [
      "Maçonnerie",
      "Électricité",
      "Plomberie",
      "Plâtrerie",
      "Revêtement de sol dur",
      "Revêtement de sol souple",
      "Ravalement et isolation thermique par l'extérieur et bardage",
    ],
    website: "https://auxiliis-pingere.fr",
    position: 1,
  },
];

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Set a valid ADMIN_EMAIL before running the database seed");
  }
  if (!password || password.length < 12) {
    throw new Error("Set an ADMIN_PASSWORD with at least 12 characters before running the database seed");
  }
  if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32) {
    throw new Error("Set an AUTH_SECRET with at least 32 characters before running the database seed");
  }

  for (const [name, slug] of cats)
    await db.category.upsert({ where: { slug }, update: {}, create: { name, slug } });

  // Clients de départ, uniquement si la table est vide : les ajouts et les
  // modifications faits dans l'admin ne sont jamais écrasés.
  if ((await db.client.count()) === 0) await db.client.createMany({ data: clients });

  const passwordHash = await hashPassword(password);
  await db.admin.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash },
  });
}

main()
  .catch((error: unknown) => {
    console.error("Database seed failed:", error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
