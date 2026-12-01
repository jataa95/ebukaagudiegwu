"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Button } from "./Button";

const links = [
  { label: "Works", href: "#works" },
  { label: "Series", href: "#series" },
  { label: "Artist", href: "#artist" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
];

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a href="#top" className="logo" aria-label={`${site.name}, home`} onClick={onClick}>
      <span className="logo__tiles" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="logo__word">
        Ebuka <b>Agudiegwu</b>
      </span>
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // Tuck the bar away while scrolling down, bring it back on the way up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 200 && y > lastY);
      lastY = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""} ${open ? "is-open" : ""}`}>
        <div className="wrap nav__bar">
          <Logo onClick={close} />
          <nav className="nav__links" aria-label="Main">
            {links.map((l, i) => (
              <a key={l.href} href={l.href}>
                <sup>{String(i + 1).padStart(2, "0")}</sup>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="nav__end">
            <Button href="#commission" variant="primary" className="btn--sm nav__cta">
              Enquire
            </Button>
            <button
              ref={toggle}
              className="nav__toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span>{open ? "Close" : "Menu"}</span>
              <i aria-hidden />
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className="menu" aria-hidden={!open} inert={!open}>
        <nav className="wrap menu__links" aria-label="Mobile">
          {[...links, { label: "Enquire", href: "#commission" }].map((l, i) => (
            <a key={l.href} href={l.href} onClick={close} style={{ "--i": i } as React.CSSProperties}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="wrap menu__foot">
          <span>{site.location}</span>
          <a href={site.instagram} target="_blank" rel="noopener">
            Instagram {site.handle}
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </>
  );
}
