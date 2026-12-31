"use client";

import { useEffect, useRef, useState } from "react";

// Le curseur monte une marche à la fois pendant que la section défile.
export default function ProcessStairs({ steps }: { steps: { title: string; text: string }[] }) {
  const list = useRef<HTMLOListElement>(null);
  const last = steps.length - 1;
  const [step, setStep] = useState(last);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = list.current?.getBoundingClientRect();
      if (!box) return;
      const middle = box.top + box.height / 2;
      const progress = (window.innerHeight * 0.95 - middle) / (window.innerHeight * 0.5);
      setStep(Math.max(0, Math.min(last, Math.floor(progress * steps.length))));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [last, steps.length]);

  return (
    <div className="stairs" style={{ "--step": step } as React.CSSProperties}>
      <span className="stairs-cursor" aria-hidden="true" />
      <ol ref={list}>
        {steps.map((item, index) => (
          <li key={item.title} className={index <= step ? "is-reached" : undefined} style={{ "--i": index } as React.CSSProperties}>
            <span className="stairs-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
