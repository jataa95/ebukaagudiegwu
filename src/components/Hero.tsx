"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { site, heroShots } from "@/content/site";
import { Button } from "./Button";

const AUTO_MS = 4200;
const ROT = [0, 6, -7, 3]; // tilt of the front few canvases in the pile

/**
 * A pile of canvases leaning against the studio wall. Every few seconds the
 * front one is flicked off to the back (tap or click to do it yourself); a
 * soft glow behind the pile takes on the colour of whatever is in front.
 * The name is split around the pile and inverts where it crosses a painting.
 */
export function Hero() {
  const [top, setTop] = useState(0);
  const [moved, setMoved] = useState(false);
  const paused = useRef(false);
  const n = heroShots.length;

  const next = useCallback(() => {
    setMoved(true);
    setTop((v) => (v + 1) % n);
  }, [n]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => {
        if (!paused.current && !document.hidden && !document.documentElement.classList.contains("is-loading")) next();
      }, AUTO_MS);
    }, 1500);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [next]);

  const s = heroShots[top];

  return (
    <section className="hero" aria-labelledby="hero-title" style={{ "--tone": s.tone } as CSSProperties}>
      <div className="hero__glow" aria-hidden />

      <div className="wrap hero__layout">
        <span className="kicker hero__kicker">
          <i className="dot" /> {site.role} — {site.location}
        </span>

        <h1 className="hero__title" id="hero-title">
          <span className="hero__line hero__line--1">
            <span>Ebuka</span>
          </span>
          <span className="hero__line hero__line--2">
            <span>Agudiegwu</span>
          </span>
        </h1>

        <div
          className="hero__stack"
          onPointerEnter={() => (paused.current = true)}
          onPointerLeave={() => (paused.current = false)}
        >
          <button className="pile" onClick={next} aria-label={`Showing ${s.alt}. Show the next painting`}>
            {heroShots.map((shot, j) => {
              const k = (j - top + n) % n;
              const style = {
                "--k": k,
                "--rot": `${ROT[k] ?? 0}deg`,
                zIndex: n - k,
              } as CSSProperties;
              return (
                <span key={j} className="pile__card" data-k={k === n - 1 && moved ? "out" : k > 3 ? "hidden" : k} style={style}>
                  <Image src={shot.src} alt="" placeholder="blur" sizes="(max-width: 900px) 66vw, 380px" preload={j < 3} />
                </span>
              );
            })}
          </button>
        </div>

        <a className="hero__label" href="#works" aria-live="polite">
          <span className="hero__label-k">Now showing · N°{String(top + 1).padStart(2, "0")}</span>
          <span className="hero__label-t">{s.alt}</span>
          <span className="hero__label-m">{s.meta}</span>
        </a>

        <div className="hero__copy">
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
      </div>
    </section>
  );
}
