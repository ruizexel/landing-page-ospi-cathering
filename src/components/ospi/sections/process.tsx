import { SectionHeading } from "../atoms";
import { ProcessStep } from "../cards";
import { steps } from "../content";

export default function Process() {
  return (
    <section className="ospi-section bg-ospi-red-grad" aria-labelledby="process-title">
      <div className="ospi-container">
        <div id="process-title" className="mb-14"><SectionHeading eyebrow="De la primera idea al último detalle" title="Todo conectado." accent="Todo cuidado." /></div>
        <ol className="grid gap-10 md:grid-cols-3">{steps.map((step) => <ProcessStep key={step.number} {...step} />)}</ol>
      </div>
    </section>
  );
}
