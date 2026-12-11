import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./atoms";

export default function Contact() {
  return (
    <section id="contacto" className="ospi-section relative overflow-hidden bg-ospi-red-grad text-ospi-cream">
      <div className="ospi-container relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end lg:gap-16">
        <div className="max-w-2xl">
          <SectionHeading eyebrow="Tu próxima celebración empieza aquí" title={<>Tú imaginas el momento.</>} accent="Nosotros lo hacemos posible." />
          <p className="mt-7 max-w-lg text-base leading-relaxed opacity-75">Gastronomía, logística y un equipo que cuida cada parte del encuentro. Conversemos sobre lo que tienes en mente.</p>
        </div>
        {/* Edita únicamente href para enlazar tu correo, WhatsApp o canal de contacto. */}
        <a href="mailto:" className="ospi-button shrink-0">
          Hablemos de tu evento<ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
