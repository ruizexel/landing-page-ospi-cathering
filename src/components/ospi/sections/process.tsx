import { SectionHeading } from "../atoms";
import { ProcessStep } from "../cards";
import { steps } from "../content";

export default function Process() {
  return (
    <section className="ospi-section" aria-labelledby="process-title">
      <div className="ospi-container grid items-start gap-10 md:grid-cols-2">
        <div id="process-title" className="ospi-reveal md:sticky md:top-36">
          <SectionHeading eyebrow="05 / Nuestro proceso" title="De la idea" accent="a la mesa." />
        </div>
        <ol>{steps.map((step) => <ProcessStep key={step.number} {...step} />)}</ol>
      </div>
    </section>
  );
}
