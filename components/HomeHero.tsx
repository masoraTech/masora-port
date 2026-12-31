"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Chaque mot remplit toute la largeur : c'est la largeur de la lettre qui
// s'adapte. `width` = axe wdth d'Anybody, `size` = corps en % du conteneur,
// mesurés pour que le mot suivi du curseur tombe juste.
const WORDS = [
  { text: "sites web", width: 108, size: 18.1 },
  { text: "applications", width: 85, size: 19.4 },
  { text: "ERP", width: 150, size: 33.4 },
  { text: "boutiques en ligne", width: 61, size: 20.6 },
];
const TYPE_MS = 70;
const ERASE_MS = 32;
const HOLD_MS = 2600;

export default function HomeHero() {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(WORDS[0].text.length);
  const word = WORDS[index];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let current = 0;
    let shown = WORDS[0].text.length;
    let erasing = true;
    const step = () => {
      const length = WORDS[current].text.length;
      if (erasing) {
        shown -= 1;
        if (shown <= 0) {
          erasing = false;
          current = (current + 1) % WORDS.length;
          setIndex(current);
          shown = 0;
        }
      } else {
        shown += 1;
        if (shown >= length) erasing = true;
      }
      setCount(shown);
      const wait = !erasing ? TYPE_MS : shown === WORDS[current].text.length ? HOLD_MS : ERASE_MS;
      timer = window.setTimeout(step, wait);
    };
    timer = window.setTimeout(step, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title">
        <span className="sr-only">Nous concevons et développons vos sites web, applications, ERP et boutiques en ligne.</span>
        <span className="hero-lead" aria-hidden="true">
          <span>Nous concevons</span>
          <span>et développons vos</span>
        </span>
        <span
          className="hero-word"
          aria-hidden="true"
          style={{ "--w": `${word.width}%`, "--s": word.size } as React.CSSProperties}
        >
          {word.text.slice(0, count)}<i />
        </span>
      </h1>

      <div className="hero-aside">
        <span className="hero-badge">Masora Technologies · Entreprise de services numériques</span>
        <p>Une équipe IT qui transforme vos idées en produits numériques fiables : du web au mobile, jusqu’à l’ERP.</p>
        <div className="hero-actions">
          <Link href="#services" className="act"><span>Découvrir nos expertises</span></Link>
          <Link href="/contact" className="act act-line"><span>Démarrer un projet</span></Link>
        </div>
      </div>
    </section>
  );
}
