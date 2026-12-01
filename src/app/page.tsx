import Image from "next/image";
import { site, works, heroShots, details, studio, ordinary } from "@/content/site";
import { Nav, Logo } from "@/components/Nav";
import { HeroStage } from "@/components/HeroStage";
import { Works } from "@/components/Works";
import { ProcessVideo } from "@/components/ProcessVideo";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { Marquee } from "@/components/Marquee";
import { Faq } from "@/components/Faq";
import { Enquiry } from "@/components/Enquiry";

import mintDetail from "@/assets/works/detail-mint.jpg";
import dnttDoor from "@/assets/works/detail-dntt-doorway.jpg";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <Reveal>
                <span className="kicker">
                  <i className="dot" /> {site.role} — {site.location}
                </span>
              </Reveal>
              <Reveal as="h1" className="hero__name" delay={80}>
                <span>Ebuka</span>
                <span>
                  Agu<em>diegwu</em>
                </span>
              </Reveal>
              <Reveal className="hero__sub" delay={180}>
                <p className="hero__statement">
                  Paintings of moments and spaces <span className="hl">between what was</span> and what’s next.
                </p>
                <p className="lede">Wardrobes, laundry rooms, gates and hallways, lit in colour. Self-taught, working in acrylic on canvas.</p>
                <div className="hero__actions">
                  <Button href="#works">View the works</Button>
                  <Button href="#commission" variant="ghost">
                    Acquire a painting
                  </Button>
                </div>
              </Reveal>
            </div>
            <Reveal className="hero__visual" delay={140}>
              <HeroStage shots={heroShots} />
            </Reveal>
          </div>
          <div className="wrap hero__foot" aria-hidden>
            <span>Scroll</span>
            <span>Acrylic on canvas</span>
            <span>{site.handle}</span>
          </div>
        </section>

        <Marquee />

        <Works />

        {/* Series */}
        <section className="section series" id="series">
          <div className="wrap">
            <div className="sec-head">
              <Reveal>
                <span className="kicker">(02) A series</span>
                <h2 className="display h2">
                  Ordinary moments, <span className="hl">another doorway</span>
                </h2>
              </Reveal>
              <Reveal className="sec-head__side" delay={120}>
                <p className="lede">
                  Small canvases of the minutes nobody photographs: getting dressed, sweeping up, stepping out of the studio after a long day.
                </p>
                <span className="sec-head__count">Acrylic on canvas · 28 × 35 cm</span>
              </Reveal>
            </div>
            <div className="series__row">
              {ordinary.map((s, i) => (
                <Reveal as="figure" className="series__item" key={i} delay={i * 120}>
                  <div className="series__frame">
                    <Image src={s.src} alt={s.alt} placeholder="blur" sizes="(max-width: 900px) 80vw, 400px" />
                  </div>
                  <figcaption>
                    <span>{["II", "III", "IV"][i]}</span>
                    {s.label}
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* The artist */}
        <section className="section artist-section" id="artist">
          <div className="wrap artist">
            <Reveal className="artist__photo">
              <div className="artist__frame">
                <Image src={studio.artist.src} alt={studio.artist.alt} placeholder="blur" sizes="(max-width: 900px) 92vw, 480px" />
              </div>
              <span className="artist__caption">Yes! The Flowered Pink, on view</span>
            </Reveal>
            <Reveal className="artist__copy" delay={120}>
              <span className="kicker">(03) The artist</span>
              <h2 className="display h2">
                The spaces <span className="hl">in between</span> are where we live
              </h2>
              <p className="lede">
                {site.name} is a self-taught painter working from {site.location}. His canvases find drama in the everyday: choosing an outfit, ironing
                a pile of laundry, a quick look back before leaving the house.
              </p>
              <p className="lede">
                Doorways, mirrors and gates recur as thresholds between private and public, past and future. Figures are painted in deep, luminous skin
                against interiors of saturated colour, each scene built from a careful pencil study.
              </p>
              <dl className="facts">
                <div>
                  <dt>Practice</dt>
                  <dd>Figurative painting</dd>
                </div>
                <div>
                  <dt>Medium</dt>
                  <dd>Acrylic on canvas</dd>
                </div>
                <div>
                  <dt>Studio</dt>
                  <dd>{site.location}</dd>
                </div>
                <div>
                  <dt>Training</dt>
                  <dd>Self-taught</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Quote */}
        <section className="quote">
          <div className="wrap">
            <Reveal as="blockquote" className="quote__text">
              “We are coming from a past and heading into a future while in the present, but the present isn’t our destination. The present is a
              threshold.”
            </Reveal>
            <Reveal className="quote__by" delay={120}>
              <span className="quote__avatar">
                <Image src={mintDetail} alt="" sizes="56px" />
              </span>
              <span>
                <strong>{site.name}</strong>
                <br />
                On Lady in Mint Two Piece
              </span>
            </Reveal>
          </div>
        </section>

        {/* Process */}
        <section className="section process-section" id="process">
          <div className="wrap">
            <div className="process">
              <Reveal className="process__media">
                <ProcessVideo
                  src="/process-ordinary-moment.mp4"
                  poster="/process-ordinary-moment.jpg"
                  label="Ebuka P. Agudiegwu painting Ordinary Moment III"
                  tag="In progress · Ordinary Moment III"
                />
              </Reveal>
              <Reveal className="process__copy" delay={120}>
                <span className="kicker">(04) In the studio</span>
                <h2 className="display h2">
                  From pencil line to <span className="hl">lit room</span>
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
                  <div className="still__frame">
                    <Image src={s.src} alt={s.alt} placeholder="blur" sizes="(max-width: 600px) 92vw, 400px" />
                  </div>
                  <figcaption>
                    <span>0{i + 1}</span> {s.label}
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Details */}
        <section className="section details-section" id="details">
          <div className="wrap">
            <div className="sec-head">
              <Reveal>
                <span className="kicker">(05) Up close</span>
                <h2 className="display h2">
                  Every room <span className="hl">breathes</span>
                </h2>
              </Reveal>
              <Reveal className="sec-head__side" delay={120}>
                <p className="lede">Skin, water, fabric and light, cropped from the canvases so you can see the brushwork.</p>
              </Reveal>
            </div>
            <div className="details">
              {details.map((d, i) => (
                <Reveal as="figure" className="detail" key={i} delay={(i % 3) * 100}>
                  <div className="detail__frame">
                    <Image src={d.src} alt={d.alt} placeholder="blur" sizes={i < 2 ? "(max-width: 900px) 92vw, 620px" : "(max-width: 900px) 46vw, 410px"} />
                  </div>
                  <figcaption>
                    <strong>{d.label}</strong>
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
            <Reveal className="commission__copy">
              <span className="kicker">(07) Acquisitions &amp; commissions</span>
              <h2 className="display h2">Bring a moment home</h2>
              <p className="lede">
                Ask after one of the paintings above, or describe a scene from your own life that deserves to be painted. You can also message the
                studio on Instagram at{" "}
                <a className="text-link" href={site.instagram} target="_blank" rel="noopener">
                  {site.handle}
                </a>
                .
              </p>
              <div className="commission__visual">
                <Image src={dnttDoor} alt="Children playing beyond an open doorway, a detail from Do Not Try This at Home" placeholder="blur" sizes="(max-width: 900px) 92vw, 460px" />
                <span className="sticker" aria-hidden>
                  Originals
                  <br />+ commissions
                </span>
              </div>
            </Reveal>
            <Reveal className="commission__form" delay={120}>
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
                  <a href="#series">Series</a>
                </li>
                <li>
                  <a href="#artist">The artist</a>
                </li>
                <li>
                  <a href="#process">Process</a>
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
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
