import type { Metadata } from "next";
import Link from "next/link";
import ClientCarousel from "@/components/ClientCarousel";
import ExpertiseContent from "@/components/ExpertiseContent";
import HomeHero from "@/components/HomeHero";
import ProcessStairs from "@/components/ProcessStairs";
import ServiceFigure from "@/components/ServiceFigure";
import { getCategories, getClients } from "@/lib/queries";
import { serviceInfo } from "@/lib/services";

export const dynamic = "force-dynamic";

const PROCESS = [
  { title: "Analyse", text: "Nous étudions vos besoins, vos utilisateurs et vos objectifs métier." },
  { title: "Conception", text: "Architecture, maquettes et choix techniques validés avec vous." },
  { title: "Développement", text: "Sprints courts, démonstrations régulières et code testé." },
  { title: "Lancement & suivi", text: "Mise en production, formation et maintenance évolutive." },
];

function ContactBand() {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <h2 id="cta-title">Un projet en tête ? <span className="wide">Construisons-le ensemble.</span></h2>
      <p>Parlez-nous de vos objectifs : nous revenons vers vous sous 48 h avec une première proposition.</p>
      <Link href="/contact" className="act"><span>Démarrer un projet</span></Link>
    </section>
  );
}

export async function generateMetadata({ searchParams }: { searchParams: { cat?: string } }): Promise<Metadata> {
  const category = searchParams.cat && (await getCategories()).find(({ slug }) => slug === searchParams.cat);
  if (!category) return {};
  return { title: `${category.name} | Masora Technologies`, description: serviceInfo(category.slug).description };
}

export default async function Home({ searchParams }: { searchParams: { cat?: string } }) {
  const cat = searchParams.cat;
  const [categories, clients] = await Promise.all([
    getCategories(),
    getClients(),
  ]);
  const currentCategory = cat ? categories.find((category) => category.slug === cat) : null;
  const current = cat ? currentCategory?.name ?? cat : null;

  if (cat && current) {
    const info = serviceInfo(cat);
    return (
      <main className="category-listing">
        <section className="category-page" aria-labelledby="category-title">
          <div className="category-heading">
            <div className="category-copy">
              <div className="breadcrumbs"><Link href="/">Accueil</Link><span>/</span><span>Expertises</span><span>/</span><b>{current}</b></div>
              <span className="category-eyebrow">MASORA TECHNOLOGIES · NOS EXPERTISES</span>
              <h1 id="category-title">{current}</h1>
              <p>{info.description}</p>
            </div>
          </div>
          <nav className="category-tabs" aria-label="Explorer les catégories">
            <Link href="/#services" className="category-tab">Toutes les expertises</Link>
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/?cat=${category.slug}`}
                className={`category-tab${category.slug === cat ? " active" : ""}`}
                aria-current={category.slug === cat ? "page" : undefined}
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </section>
        <ExpertiseContent info={info} />
        <ContactBand />
      </main>
    );
  }

  return (
    <main className="home-page">
      <HomeHero />

      <section className="services" id="services" aria-labelledby="services-title">
        <div className="section-head">
          <span className="section-eyebrow">01 · NOS SERVICES</span>
          <h2 id="services-title">Des expertises techniques au service de votre activité.</h2>
          <p>De la première maquette à la mise en production, nous couvrons tout le cycle de vie de vos projets numériques.</p>
        </div>
        <div className="services-index">
          {categories.map((category, index) => {
            const info = serviceInfo(category.slug);
            return (
              <Link key={category.slug} href={`/?cat=${category.slug}`} className="service">
                <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{category.name}</h3>
                <div className="service-text">
                  <p>{info.description}</p>
                  <span>Découvrir</span>
                </div>
                <ServiceFigure icon={info.icon} />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="process" aria-labelledby="process-title">
        <div className="section-head">
          <span className="section-eyebrow">02 · NOTRE MÉTHODE</span>
          <h2 id="process-title">Un processus clair, de l’idée au lancement.</h2>
        </div>
        <ProcessStairs steps={PROCESS} />
      </section>

      {clients.length > 0 && (
        <section className="clients" id="clients" aria-labelledby="clients-title">
          <div className="section-head">
            <span className="section-eyebrow">03 · NOS CLIENTS</span>
            <h2 id="clients-title">Nos clients</h2>
            <Link href="/clients" className="act act-line"><span>Voir tous nos clients</span></Link>
          </div>
          <ClientCarousel clients={clients} />
        </section>
      )}

      <ContactBand />
    </main>
  );
}
