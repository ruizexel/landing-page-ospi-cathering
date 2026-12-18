import ContactForm from "./contact-form";
import { SectionHeading } from "./atoms";

export default function Contact() {
  return (
    <section id="contacto" className="ospi-section bg-ospi-red-grad">
      <div className="ospi-container ospi-contact-grid ospi-reveal">
        <div className="ospi-contact-copy">
          <SectionHeading eyebrow="Contacto" title="Hablemos de" accent="tu celebración."
            description="Cuéntanos la fecha, el lugar y cuántas personas esperas. Con esos detalles podemos empezar a diseñar tu propuesta. Tu solicitud llega directamente a nuestro panel de seguimiento." />
          <div className="ospi-contact-detail">
            <span aria-hidden="true" className="ospi-mark" />
            <p>Gastronomía, planeación y logística para bodas, eventos corporativos y celebraciones privadas.</p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
