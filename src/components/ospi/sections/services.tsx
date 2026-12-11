import { SectionHeading } from "../atoms";
import { ServiceCard } from "../cards";
import { services } from "../content";

export default function Services() {
  return (
    <section id="servicios" className="ospi-section bg-ospi-red-grad">
      <div className="ospi-container">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="02 / Eventos con identidad" title="Cada ocasión," accent="su propia esencia." />
          <p className="max-w-xs text-sm leading-relaxed text-ospi-cream/75">Una celebración íntima o un gran encuentro. Integramos cocina, organización y servicio para cuidar la experiencia completa.</p>
        </div>
        <div className="grid border-t border-ospi-gold/35 md:grid-cols-3">{services.map((service) => <ServiceCard key={service.number} {...service} />)}</div>
      </div>
    </section>
  );
}
