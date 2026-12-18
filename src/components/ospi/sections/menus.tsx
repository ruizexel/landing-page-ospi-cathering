import { SectionHeading } from "../atoms";
import { MenuCard } from "../cards";
import { menus } from "../content";

export default function Menus() {
  return (
    <section id="menus" className="ospi-section bg-ospi-red-deep">
      <div className="ospi-container">
        <div className="ospi-reveal mb-14"><SectionHeading eyebrow="03 / Nuestra cocina" title="Tres formas" accent="de compartir." centered description="Elige un estilo de servicio y personalizamos el menú según tus gustos y los ingredientes de temporada." /></div>
        <div className="grid md:grid-cols-3">{menus.map((menu) => <MenuCard key={menu.title} {...menu} />)}</div>
        <p className="mt-10 text-center text-xs leading-relaxed opacity-65">Cuéntanos sobre alergias y preferencias alimentarias para revisar las opciones disponibles para tu evento.</p>
      </div>
    </section>
  );
}
