"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site, heroShots } from "@/content/site";
import { Button } from "./Button";

/**
 * Salon hang: canvases hung across a dark tiled wall at different sizes and
 * slight angles. A gallery spotlight follows the cursor, each canvas drifts at
 * its own depth, and the artist's name runs across the wall in "difference"
 * blend so the letters invert wherever they cross a painting.
 *
 * x / y are % of the hero box, w is vw. The `m` set is the phone layout
 * (pieces without one are hidden on phones).
 */
type Spot = { x: number; y: number; w: number };
const layout: { d: Spot; m?: Spot; r: number; z: number; frame: "black" | "mat" | "bare" }[] = [
  { d: { x: 3, y: 15, w: 13 }, m: { x: 4, y: 13, w: 36 }, r: -5, z: 0.6, frame: "mat" }, // Flowered Pink
  { d: { x: 40, y: 51, w: 9 }, r: 2, z: 1, frame: "black" }, // Rush Hour
  { d: { x: 20, y: 31, w: 7.5 }, m: { x: 8, y: 40, w: 22 }, r: 4, z: 1.3, frame: "black" }, // Ordinary Moment II
  { d: { x: 31, y: 8, w: 10 }, m: { x: 58, y: 11, w: 30 }, r: -2, z: 0.5, frame: "bare" }, // Lady in Mint
  { d: { x: 51, y: 13, w: 12 }, m: { x: 33, y: 29, w: 30 }, r: 3, z: 0.8, frame: "mat" }, // Do Not Try This at Home
  { d: { x: 81, y: 19, w: 13 }, m: { x: 68, y: 35, w: 27 }, r: 5, z: 0.6, frame: "bare" }, // Peace and Happiness
  { d: { x: 70, y: 49, w: 9.5 }, r: -3, z: 1.1, frame: "mat" }, // Chore of Choice
  { d: { x: 68, y: 8, w: 7.5 }, r: -6, z: 1.4, frame: "black" }, // Ordinary Moment III
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.classList.add("has-pointer");
        el.style.setProperty("--lx", `${(x * 100).toFixed(2)}%`);
        el.style.setProperty("--ly", `${(y * 100).toFixed(2)}%`);
        el.style.setProperty("--px", (x * 2 - 1).toFixed(3));
        el.style.setProperty("--py", (y * 2 - 1).toFixed(3));
      });
    };
    const onLeave = () => {
      el.classList.remove("has-pointer");
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const s = heroShots[active];

  return (
    <section className="hero" ref={ref} aria-labelledby="hero-title">
      <div className="hero__wall">
        {heroShots.map((shot, i) => {
          const L = layout[i];
          const style = {
            "--x": `${L.d.x}%`,
            "--y": `${L.d.y}%`,
            "--w": `${L.d.w}vw`,
            "--xm": `${L.m?.x ?? 0}%`,
            "--ym": `${L.m?.y ?? 0}%`,
            "--wm": `${L.m?.w ?? 0}vw`,
            "--r": `${L.r}deg`,
            "--z": L.z,
            "--i": i,
          } as CSSProperties;
          return (
            <div key={i} className={`piece ${L.m ? "" : "piece--desk"} ${active === i ? "is-active" : ""}`} style={style}>
              <div className="piece__hang">
                <button
                  className={`piece__frame piece__frame--${L.frame}`}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-label={`${shot.alt}, ${shot.meta}`}
                >
                  <Image src={shot.src} alt="" placeholder="blur" sizes="(max-width: 700px) 36vw, 14vw" preload={i < 4} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="hero__light" aria-hidden />

      <h1 className="hero__title" id="hero-title">
        <span className="hero__line">
          <span>Ebuka</span>
        </span>
        <span className="hero__line hero__line--r">
          <span>Agudiegwu</span>
        </span>
      </h1>

      <div className="wrap hero__bottom">
        <div className="hero__copy">
          <span className="kicker">
            <i className="dot" /> {site.role} — {site.location}
          </span>
          <p className="hero__statement">
            Paintings of moments and spaces <span className="hl">between what was</span> and what’s next.
          </p>
          <div className="hero__actions">
            <Button href="#works">View the works</Button>
            <Button href="#commission" variant="ghost">
              Acquire a painting
            </Button>
          </div>
        </div>

        <a className="hero__label" href="#works" aria-live="polite">
          <span className="hero__label-k">On the wall · N°{String(active + 1).padStart(2, "0")}</span>
          <span className="hero__label-t">{s.alt}</span>
          <span className="hero__label-m">{s.meta}</span>
        </a>
      </div>
    </section>
  );
}
