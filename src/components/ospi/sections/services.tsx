import { SectionHeading } from "../atoms";
import { ServiceCard } from "../cards";
import { services } from "../content";

export default function Services() {
  return (
    <section id="servicios" className="ospi-section bg-ospi-red-grad">
      <div className="ospi-container">
        <div className="ospi-reveal mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="02 / Servicios" title="Cada ocasión," accent="su propia esencia." />
          <p className="max-w-xs text-base leading-relaxed text-ospi-cream/80">Desde una cena íntima hasta un gran encuentro, adaptamos la cocina, el montaje y el servicio al ritmo de tu celebración.</p>
        </div>
        <div className="border-t border-ospi-gold/35">
          {services.map((service) => <ServiceCard key={service.number} {...service} />)}
        </div>
      </div>
    </section>
  );
}
