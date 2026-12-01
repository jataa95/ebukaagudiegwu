"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { works, type Work } from "@/content/site";
import { Reveal } from "./Reveal";
import { Chevron, Close } from "./Icons";
import { Button } from "./Button";

const accents = ["var(--lime)", "var(--lilac)", "var(--tomato)", "var(--teal)", "var(--lime)", "var(--lilac)"];

export function Works() {
  const [active, setActive] = useState<Work | null>(null);

  return (
    <section className="section works" id="works">
      <div className="wrap">
        <div className="sec-head">
          <Reveal>
            <span className="kicker">(01) Selected works</span>
            <h2 className="display h2">
              Rooms that hold <span className="hl">our stories</span>
            </h2>
          </Reveal>
          <Reveal className="sec-head__side" delay={120}>
            <p className="lede">Wardrobes, laundry rooms, pools and gates: everyday thresholds where people decide who to be before they step outside.</p>
            <span className="sec-head__count" aria-hidden>
              {String(works.length).padStart(2, "0")} paintings
            </span>
          </Reveal>
        </div>

        <div className="grid">
          {works.map((w, i) => (
            <Reveal as="article" className={`card card--${i}`} key={w.slug} delay={(i % 2) * 120} style={{ "--c": accents[i] } as React.CSSProperties}>
              <button className="card__frame" onClick={() => setActive(w)} aria-label={`View ${w.shots.length} images of ${w.title}`}>
                <Image src={w.cover.src} alt={w.cover.alt} placeholder="blur" sizes="(max-width: 900px) 92vw, 620px" />
                <span className="card__view" aria-hidden>
                  View {w.shots.length} <Chevron size={14} />
                </span>
              </button>
              <div className="card__label">
                <span className="card__num">N°{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="card__title">{w.title}</h3>
                  <p className="card__meta">
                    {w.medium}
                    {w.year !== "—" && <> · {w.year}</>} · <em>{w.status}</em>
                  </p>
                  <p className="card__blurb">{w.blurb}</p>
                  <div className="card__actions">
                    <Button variant="ghost" className="btn--sm" onClick={() => setActive(w)}>
                      See all views
                    </Button>
                    <a className="text-link" href="#commission">
                      Enquire
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      {active && <Lightbox work={active} onClose={() => setActive(null)} />}
    </section>
  );
}

function Lightbox({ work, onClose }: { work: Work; onClose: () => void }) {
  const [i, setI] = useState(0);
  const n = work.shots.length;
  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const html = document.documentElement;
    html.classList.add("lightbox-open");
    html.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      html.classList.remove("lightbox-open");
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [go, onClose]);

  const shot = work.shots[i];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={work.title}>
      <div className="lightbox__top">
        <div>
          <div className="lightbox__title">{work.title}</div>
          <div className="meta" >
            <span>{work.medium}</span>
            <span>{work.size}</span>
            {work.year !== "—" && <span>{work.year}</span>}
          </div>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Close" autoFocus>
          <Close />
        </button>
      </div>
      <div className="lightbox__stage">
        <Image key={i} src={shot.src} alt={shot.alt} fill sizes="100vw" quality={85} placeholder="blur" />
      </div>
      <div className="lightbox__bottom">
        <div className="thumbs">
          {work.shots.map((s, j) => (
            <button key={j} aria-current={i === j} aria-label={s.label ?? `Photo ${j + 1}`} onClick={() => setI(j)}>
              <Image src={s.src} alt="" sizes="60px" />
            </button>
          ))}
        </div>
        <div className="lightbox__nav">
          <span>
            {shot.label} · {i + 1}/{n}
          </span>
          <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous photo">
            <Chevron dir="left" />
          </button>
          <button className="icon-btn" onClick={() => go(1)} aria-label="Next photo">
            <Chevron />
          </button>
        </div>
      </div>
    </div>
  );
}
