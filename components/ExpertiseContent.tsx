import ServiceFigure from "@/components/ServiceFigure";
import type { ServiceInfo } from "@/lib/services";

/** Le corps d'une page d'expertise : définition, contenu, public, questions. */
export default function ExpertiseContent({ info }: { info: ServiceInfo }) {
  return (
    <>
      <section className="xp-intro" aria-labelledby="xp-intro-title">
        <div className="xp-intro-text">
          <h2 id="xp-intro-title">{info.question}</h2>
          {info.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <ServiceFigure icon={info.icon} />
      </section>

      <section className="xp-offers" aria-labelledby="xp-offers-title">
        <h2 id="xp-offers-title">Ce que nous mettons en place</h2>
        <ul>
          {info.offers.map((offer) => (
            <li key={offer.title}>
              <h3>{offer.title}</h3>
              <p>{offer.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="xp-audience" aria-labelledby="xp-audience-title">
        <h2 id="xp-audience-title">C’est pour vous si…</h2>
        <ul>
          {info.audience.map((situation) => <li key={situation}>{situation}</li>)}
        </ul>
      </section>

      {info.faq.length > 0 && (
        <section className="xp-faq" aria-labelledby="xp-faq-title">
          <h2 id="xp-faq-title">Vos questions</h2>
          <div>
            {info.faq.map((item) => (
              <details key={item.question}>
                <summary>{item.question}<i aria-hidden="true" /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
