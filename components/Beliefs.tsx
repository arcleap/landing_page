import { beliefs } from "@/content/beliefs";
import { BeliefDrawing } from "@/components/figures/BeliefFigures";
import { SectionHead } from "@/components/SectionHead";

export function Beliefs() {
  return (
    <section id="beliefs" className="beliefs scroll-mt-24" aria-labelledby="beliefs-title">
      <div className="container">
        <SectionHead name={beliefs.label} id="beliefs-title" />
        <div className="belief-row" data-reveal>
          {beliefs.items.map((item) => (
            <article key={item.figure} className="belief">
              <BeliefDrawing figure={item.figure} />
              <h3>{item.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
