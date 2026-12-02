import { hero } from "@/content/hero";
import { HumanCircle } from "@/components/figures/HumanCircle";
import { SectionHead } from "@/components/SectionHead";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <SectionHead
          number="00"
          name={hero.eyebrow}
          aside={
            <span className="status">
              <span className="status-dot" aria-hidden="true" />
              {hero.status}
            </span>
          }
        />
        <div className="grid hero-grid">
          <div className="hero-copy">
            <p className="hero-line">{hero.line}</p>
            <h1 id="hero-title">
              <span>{hero.h1.lead}</span>{" "}
              <span>
                {hero.h1.tail} <span className="accent-text">{hero.h1.accent}</span>
              </span>
            </h1>
            <p className="hero-body">{hero.body}</p>
            <div className="actions">
              <a className="button" href={hero.cta.href}>
                <span>{hero.cta.label}</span>
                <span aria-hidden="true">→</span>
              </a>
              <a className="text-link hero-email" href={`mailto:${hero.email}`}>
                {hero.email}
              </a>
            </div>
          </div>
          <div className="hero-figure">
            <HumanCircle caption={hero.figure.caption} />
          </div>
        </div>
      </div>
    </section>
  );
}
