import { SectionHeading } from "../atoms";
import { GalleryImage } from "../cards";
import { gallery } from "../content";

export default function Gallery() {
  return (
    <section id="galeria" className="ospi-section bg-ospi-red-grad">
      <div className="ospi-container">
        <div className="ospi-reveal mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="04 / El universo Ospina" title="De la cocina" accent="a la celebración." />
          <p className="max-w-xs text-sm leading-relaxed text-ospi-cream/65">La cocina, la puesta en escena y esos pequeños gestos que hacen que todo encuentre su lugar.</p>
        </div>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">{gallery.map((image) => <GalleryImage key={image.number} {...image} />)}</div>
      </div>
    </section>
  );
}
