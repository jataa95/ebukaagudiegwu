"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/content/site";

const MIN_MS = 2200; // always long enough to read the name and see the door open
const MAX_MS = 6500; // never hold a slow connection hostage

/**
 * Opening scene: a dark room with a single door. As the page loads, the door
 * swings open and warm light spills across the floor; when everything is
 * ready, we step through the doorway into the site. The theme is the
 * "threshold" that runs through the paintings.
 */
export function Preloader() {
  const [phase, setPhase] = useState<"loading" | "leaving" | "done">("loading");
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    html.classList.add("is-loading");
    window.scrollTo(0, 0);

    // Real progress: eager images on the page, web fonts, and the window load event.
    const imgs = Array.from(document.images).filter((i) => i.loading !== "lazy");
    let fontsReady = false;
    let loaded = document.readyState === "complete";
    document.fonts?.ready.then(() => (fontsReady = true));
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);

    const real = () => {
      const done = imgs.length ? imgs.filter((i) => i.complete).length / imgs.length : 1;
      return loaded ? 1 : 0.15 + 0.65 * done + (fontsReady ? 0.1 : 0);
    };

    const start = performance.now();
    let shown = 0;
    let raf = 0;
    let timers: number[] = [];

    const finish = () => {
      setPhase("leaving");
      html.classList.remove("is-loading");
      timers.push(window.setTimeout(() => setPhase("done"), reduced ? 400 : 1500));
    };

    const tick = (now: number) => {
      const t = now - start;
      const clock = 1 - Math.pow(1 - Math.min(1, t / MIN_MS), 3); // ease-out timeline
      const target = t > MAX_MS ? 1 : Math.min(clock, real());
      shown += (target - shown) * 0.09;
      if (target === 1 && 1 - shown < 0.004) shown = 1;
      el.style.setProperty("--p", shown.toFixed(4));
      if (count.current) count.current.textContent = String(Math.round(shown * 100)).padStart(3, "0");
      if (shown >= 1) {
        timers.push(window.setTimeout(finish, 260));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      timers = [];
      window.removeEventListener("load", onLoad);
      html.classList.remove("is-loading");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div ref={root} className={`preloader ${phase === "leaving" ? "is-leaving" : ""}`} role="status" aria-live="polite" aria-label={`Loading ${site.name}`}>
      <div className="preloader__top" aria-hidden>
        <span>{site.role}</span>
        <span>{site.location}</span>
      </div>

      <div className="preloader__stage" aria-hidden>
        <div className="preloader__spill" />
        <div className="preloader__door">
          <div className="preloader__light">
            <span className="preloader__figure" />
          </div>
          <div className="preloader__leaf" />
        </div>
      </div>

      <div className="preloader__name" aria-hidden>
        {site.name.split(" ").map((word, w) => (
          <span className="preloader__word" key={w}>
            {word.split("").map((ch, i) => (
              <span key={i} style={{ "--i": w * 6 + i } as CSSProperties}>
                {ch}
              </span>
            ))}
          </span>
        ))}
      </div>

      <div className="preloader__bottom" aria-hidden>
        <span className="preloader__tag">
          Between what was &amp; <em>what’s next</em>
        </span>
        <span className="preloader__count">
          <span ref={count}>000</span>
          <sup>%</sup>
        </span>
      </div>
    </div>
  );
}
