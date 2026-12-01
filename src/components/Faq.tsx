import { faqs } from "@/content/site";
import { Reveal } from "./Reveal";
import { Button } from "./Button";

export function Faq() {
  return (
    <section className="section faq-section" id="faq">
      <div className="wrap faq">
        <Reveal className="faq__aside">
          <span className="kicker">(06) Questions</span>
          <h2 className="display h2">
            Before you <span className="hl">begin</span>
          </h2>
          <p className="lede">What collectors usually ask about originals, commissions and shipping.</p>
          <Button href="#commission" variant="ghost">
            Ask the studio
          </Button>
        </Reveal>
        <Reveal className="faq__list" delay={120}>
          {faqs.map((f, i) => (
            <details className="faq__item" key={f.q} name="faq" open={i === 0}>
              <summary>
                <span className="faq__num">{String(i + 1).padStart(2, "0")}</span>
                <span className="faq__q">{f.q}</span>
                <span className="faq__icon" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
