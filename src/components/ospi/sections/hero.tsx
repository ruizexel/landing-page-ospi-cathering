import { useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { ActionLink } from "../atoms";
import { imagery } from "../content";

const slides = [
  { src: imagery.about, alt: "Últimos toques de sal sobre un filete con verduras asadas" },
  { src: imagery.table, alt: "Mesa de aperitivos entre flores y velas" },
  { src: imagery.chef, alt: "Chef terminando el emplatado en cocina" },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const advance = (step: number) => setCurrent((index) => (index + step + slides.length) % slides.length);

  return (
    <section
      id="inicio"
      className="ospi-hero"
      aria-labelledby="hero-title"
      onTouchStart={({ touches }) => {
        touchStart.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
      }}
      onTouchEnd={({ changedTouches }) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start) return;
        const dx = changedTouches[0].clientX - start.x;
        const dy = changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 2)) advance(dx < 0 ? 1 : -1);
      }}
    >
      <div className="ospi-hero-images">
        {slides.map(({ src, alt }, index) => (
          <img
            key={src}
            src={src}
            alt={alt}
            aria-hidden={index !== current}
            className={index === current ? "is-current" : ""}
            loading={index === 0 ? "eager" : "lazy"}
          />
        ))}
      </div>

      <div className="ospi-container ospi-hero-body">
        <div className="ospi-hero-copy">
          <p className="ospi-eyebrow">Gastronomía de autor</p>
          <h1 id="hero-title" className="font-serif">El arte de<br /><em>celebrar.</em></h1>
          <p className="ospi-intro">
            Diseñamos el menú, el montaje y el servicio para bodas, eventos corporativos y celebraciones privadas.
          </p>
          <div className="ospi-hero-actions">
            <ActionLink href="#servicios">Nuestros servicios</ActionLink>
            <a href="#menus" className="ospi-text-link">Ver menús <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>

        <div className="ospi-hero-bottom">
          <a href="#nosotros" className="ospi-discover" aria-label="Descubre quiénes somos">
            <ArrowDown size={22} strokeWidth={1.3} aria-hidden="true" />
            <span>Descubre más</span>
          </a>
          <div className="ospi-slider" role="group" aria-label="Fotografías de portada">
            <span aria-live="polite" aria-atomic="true" className="sr-only">
              Foto {current + 1} de {slides.length}. {slides[current].alt}
            </span>
            <div className="ospi-slide-index" aria-hidden="true">
              0{current + 1}
              <span className="ospi-track"><span style={{ transform: `translateX(${current * 100}%)`, width: `${100 / slides.length}%` }} /></span>
              <span>0{slides.length}</span>
            </div>
            <button type="button" aria-label="Foto anterior" onClick={() => advance(-1)}>
              <ArrowLeft size={20} strokeWidth={1.4} />
            </button>
            <button type="button" aria-label="Foto siguiente" onClick={() => advance(1)}>
              <ArrowRight size={20} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
