import Image from "next/image";
import { site, works, heroShots, details, studio, ordinary } from "@/content/site";
import { Nav, Logo } from "@/components/Nav";
import { HeroRing } from "@/components/HeroRing";
import { Works } from "@/components/Works";
import { Angles } from "@/components/Angles";
import { ProcessVideo } from "@/components/ProcessVideo";
import { Parallax } from "@/components/Parallax";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { Marquee } from "@/components/Marquee";
import { Faq } from "@/components/Faq";
import { Enquiry } from "@/components/Enquiry";
import { Pin } from "@/components/Icons";

import mintDetail from "@/assets/works/detail-mint.jpg";
import peace from "@/assets/works/peace-and-happiness.jpg";
import dnttDoor from "@/assets/works/detail-dntt-doorway.jpg";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="wrap hero__inner">
            <Reveal className="hero__corner hero__corner--l">
              <span>N° 01–09</span>
              <span>Selected paintings</span>
            </Reveal>
            <Reveal className="hero__corner hero__corner--r">
              <span>Acrylic · Canvas</span>
              <span>Self-taught</span>
            </Reveal>

            <Reveal>
              <span className="eyebrow eyebrow--plain">Contemporary Painting · {site.location}</span>
            </Reveal>
            <Reveal as="h1" className="display h1 hero__title" delay={100}>
              <span className="hero__line">Between what was</span>
              <span className="hero__line hero__line--indent">
                &amp;{" "}
                <em>
                  what’s next
                  <svg className="brush" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden>
                    <path d="M3 15c40-7 92-10 146-8 52 2 98 5 148 1-36 6-90 9-140 8-52-1-104 2-154-1z" />
                  </svg>
                </em>
              </span>
            </Reveal>
            <Reveal className="hero__sub" delay={200}>
              <p className="lede">
                Paintings by {site.name} of ordinary moments and the doorways we pass through: wardrobes, laundry rooms, gates and hallways, lit in
                colour.
              </p>
              <div className="hero__actions">
                <Button href="#works">View the Works</Button>
                <a className="text-link" href="#commission">
                  Acquire a painting
                </a>
              </div>
            </Reveal>
          </div>
          <HeroRing shots={heroShots} />
        </section>

        <Marquee />

        <Works />

        {/* Series */}
        <section className="section round" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Reveal className="head head--center">
              <span className="eyebrow">A Series</span>
              <h2 className="display h2">
                Ordinary Moments, <em>Another</em> Doorway
              </h2>
            </Reveal>
            <Angles shots={ordinary} title="Ordinary Moment" meta="Acrylic on canvas · 28 × 35 cm" />
          </div>
        </section>

        {/* The artist */}
        <section className="section band" id="artist">
          <div className="wrap artist">
            <Reveal>
              <span className="eyebrow">The Artist</span>
              <div className="artist__photo">
                <div className="frame">
                  <Image src={studio.artist.src} alt={studio.artist.alt} placeholder="blur" sizes="360px" />
                </div>
                <div className="artist__caption">
                  <Pin /> Painting from {site.location}
                </div>
              </div>
            </Reveal>
            <Reveal className="artist__copy" delay={120}>
              <h2 className="display h2">
                The Spaces <em>In Between</em> Are Where We Live
              </h2>
              <p className="lede">
                {site.name} is a self-taught painter working from {site.location}. His canvases find drama in the everyday: choosing an outfit, ironing
                a pile of laundry, a quick look back before leaving the house.
              </p>
              <p className="lede">
                Doorways, mirrors and gates recur as thresholds between private and public, past and future. The figures are painted in deep, luminous
                skin against interiors of saturated colour, each scene built from a careful pencil study.
              </p>
              <dl className="practice">
                <div>
                  <dt>Practice</dt>
                  <dd>Figurative painting</dd>
                </div>
                <div>
                  <dt>Materials</dt>
                  <dd>Acrylic on canvas, pencil</dd>
                </div>
                <div>
                  <dt>Studio</dt>
                  <dd>{site.location}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Story */}
        <section className="section story-section">
          <div className="wrap story">
            <Reveal>
              <span className="eyebrow">In His Words</span>
            </Reveal>
            <Reveal delay={100}>
              <blockquote className="story__quote">
                <span className="story__mark" aria-hidden>
                  “
                </span>
                We are coming from a past and heading into a future while in the present, but the present isn’t our destination. The present is a
                threshold.
              </blockquote>
              <div className="story__meaning">
                <span className="story__avatar">
                  <Image src={mintDetail} alt="" sizes="44px" />
                </span>
                <span>
                  <strong>{site.name}</strong>
                  <br />
                  On Lady in Mint Two Piece
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        <Parallax src={peace} alt="Some Peace and Happiness: two friends in swim caps embracing in a turquoise pool" />

        {/* Process */}
        <section className="section" id="process">
          <div className="wrap">
            <div className="process">
              <Reveal>
                <ProcessVideo
                  src="/process-ordinary-moment.mp4"
                  poster="/process-ordinary-moment.jpg"
                  label="Ebuka P. Agudiegwu painting Ordinary Moment III"
                  tag="In progress · Ordinary Moment III"
                />
              </Reveal>
              <Reveal className="head__side" delay={120}>
                <span className="eyebrow">In the Studio</span>
                <h2 className="display h2">
                  From Pencil Line to <em>Lit</em> Room
                </h2>
                <p className="lede">Every painting begins as an everyday moment and is built slowly, brush by fine brush, until the room glows.</p>
                <ol className="steps">
                  <li>
                    <strong>The moment</strong>
                    <span>A habit, a memory, a doorway at home. Every work starts with something small that holds a bigger story.</span>
                  </li>
                  <li>
                    <strong>The pencil study</strong>
                    <span>The whole composition is drawn out first, figures, tiles and folds, so nothing in the room is left to chance.</span>
                  </li>
                  <li>
                    <strong>Colour &amp; light</strong>
                    <span>Acrylic goes on in thin layers: deep skin, saturated walls, and the light that falls through a door.</span>
                  </li>
                </ol>
              </Reveal>
            </div>

            <div className="stills">
              {studio.stills.map((s, i) => (
                <Reveal as="figure" className="still" key={i} delay={i * 100}>
                  <div className="frame">
                    <Image src={s.src} alt={s.alt} placeholder="blur" sizes="(max-width: 600px) 50vw, 400px" />
                  </div>
                  <figcaption>{s.label}</figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Details */}
        <section className="section details-section" id="details">
          <div className="wrap">
            <Reveal className="head head--center">
              <span className="eyebrow">Surface &amp; Detail</span>
              <h2 className="display h2">
                Up Close, Every Room <em>Breathes</em>
              </h2>
            </Reveal>
            <div className="details">
              {details.map((d, i) => (
                <Reveal as="figure" className="detail" key={i} delay={(i % 3) * 100}>
                  <div className="frame">
                    <Image src={d.src} alt={d.alt} placeholder="blur" sizes={i < 2 ? "(max-width: 960px) 100vw, 620px" : "(max-width: 960px) 50vw, 410px"} />
                  </div>
                  <figcaption>
                    {d.label}
                    <span>{d.from}</span>
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <Faq />

        {/* Commission */}
        <section className="commission" id="commission">
          <div className="wrap commission__grid">
            <Reveal className="commission__visual">
              <div className="commission__arch">
                <Image src={dnttDoor} alt="Children playing beyond an open doorway, a detail from Do Not Try This at Home" placeholder="blur" sizes="(max-width: 960px) 80vw, 460px" />
              </div>
              <svg className="seal" viewBox="0 0 200 200" aria-hidden>
                <defs>
                  <path id="seal-circle" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" />
                </defs>
                <circle cx="100" cy="100" r="98" />
                <text>
                  <textPath href="#seal-circle">Originals · Commissions · Ships worldwide ·</textPath>
                </text>
                <path className="seal__star" d="M100 76c3 11 9 18 22 24-13 6-19 13-22 24-3-11-9-18-22-24 13-6 19-13 22-24z" />
              </svg>
            </Reveal>
            <Reveal className="commission__copy" delay={120}>
              <span className="eyebrow">Acquisitions &amp; Commissions</span>
              <h2 className="display h2">
                Bring a Moment <em>Home</em>
              </h2>
              <p className="lede">
                Ask after one of the paintings above, or describe a scene from your own life that deserves to be painted. You can also message the
                studio on Instagram at{" "}
                <a className="text-link" href={site.instagram} target="_blank" rel="noopener">
                  {site.handle}
                </a>
                .
              </p>
              <Enquiry />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div className="footer__about">
              <Logo />
              <p>Paintings of moments and spaces between what was and what’s next, made in {site.location} for collectors worldwide.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li>
                  <a href="#works">Works</a>
                </li>
                <li>
                  <a href="#artist">The Artist</a>
                </li>
                <li>
                  <a href="#process">Process</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ul>
            </div>
            <div>
              <h4>Works</h4>
              <ul>
                {works.slice(0, 4).map((w) => (
                  <li key={w.slug}>
                    <a href="#works">{w.title}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Studio</h4>
              <ul>
                <li>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener">
                    Instagram {site.handle}
                  </a>
                </li>
                <li>{site.location}</li>
              </ul>
            </div>
          </div>
          <div className="footer__word" aria-hidden>
            Agudiegwu
          </div>
          <div className="footer__bottom">
            <span>
              © {new Date().getFullYear()} {site.name}. All works and images © the artist.
            </span>
            <a href="#top" className="text-link">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
