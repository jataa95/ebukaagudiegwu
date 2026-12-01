"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site, preloadShots } from "@/content/site";

const MIN_MS = 2400; // long enough to see a few canvases and the name fill
const MAX_MS = 6500; // never hold a slow connection hostage
const TILES = 12;
const PANELS = 6;

/**
 * Opening scene, like flicking through canvases stacked against a studio wall.
 * A door-shaped frame flips through the paintings while the surname fills with
 * paint from the floor up and a row of bathroom tiles counts the progress.
 * When ready, the screen is pulled away in stripes of ink and lime.
 */
export function Preloader() {
  const [phase, setPhase] = useState<"loading" | "leaving" | "done">("loading");
  const [frame, setFrame] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const html = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    html.classList.add("is-loading");
    window.scrollTo(0, 0);

    // Real progress: eager images, web fonts, and the window load event.
    const imgs = Array.from(document.images).filter((i) => i.loading !== "lazy");
    let fontsReady = false;
    let loaded = document.readyState === "complete";
    document.fonts?.ready.then(() => (fontsReady = true));
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);
    const real = () => {
      const done = imgs.length ? imgs.filter((i) => i.complete).length / imgs.length : 1;
      return loaded ? 1 : 0.12 + 0.68 * done + (fontsReady ? 0.1 : 0);
    };

    const start = performance.now();
    let shown = 0;
    let raf = 0;
    const timers: number[] = [];

    // Flick through canvases, slowing down as loading completes.
    let flick = 0;
    let nextFlick = start + 140;

    const finish = () => {
      setPhase("leaving");
      timers.push(window.setTimeout(() => html.classList.remove("is-loading"), reduced ? 0 : 650));
      timers.push(window.setTimeout(() => setPhase("done"), reduced ? 350 : 1700));
    };

    const tick = (now: number) => {
      const t = now - start;
      const clock = 1 - Math.pow(1 - Math.min(1, t / MIN_MS), 2.4);
      const target = t > MAX_MS ? 1 : Math.min(clock, real());
      shown += (target - shown) * 0.08;
      if (target === 1 && 1 - shown < 0.004) shown = 1;
      el.style.setProperty("--p", shown.toFixed(4));
      if (count.current) count.current.textContent = String(Math.round(shown * 100)).padStart(3, "0");

      if (!reduced && now >= nextFlick && shown < 1) {
        flick = (flick + 1) % preloadShots.length;
        setFrame(flick);
        nextFlick = now + 150 + shown * 260;
      }

      if (shown >= 1) {
        timers.push(window.setTimeout(finish, 320));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("load", onLoad);
      html.classList.remove("is-loading");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div ref={root} className={`pl ${phase === "leaving" ? "is-leaving" : ""}`} role="status" aria-label={`Loading ${site.name}`}>
      <div className="pl__panels" aria-hidden>
        {Array.from({ length: PANELS }, (_, i) => (
          <span key={i} className="pl__panel pl__panel--color" style={{ "--i": i } as CSSProperties} />
        ))}
        {Array.from({ length: PANELS }, (_, i) => (
          <span key={i} className="pl__panel" style={{ "--i": i } as CSSProperties} />
        ))}
      </div>

      <div className="pl__content" aria-hidden>
        <div className="pl__top">
          <span>Ebuka P. Agudiegwu</span>
          <span>Portfolio — {new Date().getFullYear()}</span>
          <span>{site.location}</span>
        </div>

        <div className="pl__center">
          <div className="pl__frame">
            {preloadShots.map((s, i) => (
              <Image key={i} src={s.src} alt="" sizes="220px" quality={60} className={i === frame ? "is-on" : ""} preload={i < 3} />
            ))}
          </div>
          <span className="pl__caption">
            <b>{String(frame + 1).padStart(2, "0")}</b> {preloadShots[frame].alt}
          </span>
        </div>

        <div className="pl__word">
          <span className="pl__word-outline">Agudiegwu</span>
          <span className="pl__word-fill">Agudiegwu</span>
        </div>

        <div className="pl__bottom">
          <span className="pl__status">Opening the studio</span>
          <span className="pl__tiles">
            {Array.from({ length: TILES }, (_, i) => (
              <i key={i} style={{ "--t": i / TILES } as CSSProperties} />
            ))}
          </span>
          <span className="pl__count">
            <span ref={count}>000</span>%
          </span>
        </div>
      </div>
    </div>
  );
}
