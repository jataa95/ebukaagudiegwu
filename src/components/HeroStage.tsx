"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Shot } from "@/content/site";

/**
 * A tall "doorway" that changes painting every few seconds: the next canvas
 * wipes up from the floor like a door being pushed open. A wall label underneath
 * names what is showing. Pauses for reduced motion and when off screen.
 */
export function HeroStage({ shots }: { shots: (Shot & { meta: string })[] }) {
  const [i, setI] = useState(0);
  const n = shots.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const start = () => {
      window.clearInterval(id);
      id = window.setInterval(() => setI((v) => (v + 1) % n), 3600);
    };
    const onVis = () => (document.hidden ? window.clearInterval(id) : start());
    // Wait for the preloader to finish before the first change.
    const delay = window.setTimeout(start, 2600);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearTimeout(delay);
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [n]);

  const s = shots[i];

  return (
    <figure className="stage">
      <div className="stage__door">
        {shots.map((shot, j) => (
          <div key={j} className={`stage__slide ${j === i ? "is-active" : ""} ${j === (i - 1 + n) % n ? "is-prev" : ""}`}>
            <Image src={shot.src} alt={j === i ? shot.alt : ""} placeholder="blur" sizes="(max-width: 900px) 80vw, 460px" preload={j === 0} />
          </div>
        ))}
        <span className="stage__count" aria-hidden>
          {String(i + 1).padStart(2, "0")}
          <small>/{String(n).padStart(2, "0")}</small>
        </span>
      </div>
      <figcaption className="label" aria-live="polite">
        <span className="label__title">{s.alt}</span>
        <span className="label__meta">{s.meta}</span>
      </figcaption>
      <div className="stage__dots" role="tablist" aria-label="Choose painting">
        {shots.map((shot, j) => (
          <button key={j} role="tab" aria-selected={j === i} aria-label={shot.alt} onClick={() => setI(j)} />
        ))}
      </div>
    </figure>
  );
}
