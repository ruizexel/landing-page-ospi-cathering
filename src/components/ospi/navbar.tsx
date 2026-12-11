import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Brand } from "./atoms";
import { navigation } from "./content";

const linkClass =
  "relative text-[11px] uppercase tracking-[0.22em] text-ospi-cream/70 transition-colors duration-300 hover:text-ospi-gold after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-ospi-gold after:transition-all after:duration-300 hover:after:w-full";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("ospi-menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        solid
          ? "border-ospi-gold/20 bg-ospi-red-deep/95 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-24 md:px-10">
        <Brand onClick={() => setOpen(false)} />

        <nav
          aria-label="Navegación principal"
          className="absolute inset-y-0 left-1/2 hidden -translate-x-1/2 items-center gap-6 xl:gap-8 xl:flex"
        >
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={linkClass}>
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="hidden border border-ospi-gold/60 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-ospi-gold transition-colors duration-300 hover:bg-ospi-gold hover:text-ospi-noir sm:inline-block"
          >
            Cotizar evento
          </a>
          <button
            id="ospi-menu-toggle"
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="ospi-menu"
            className="grid h-11 w-11 place-items-center text-ospi-cream transition-colors duration-300 hover:text-ospi-gold xl:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        id="ospi-menu"
        hidden={!open}
        className={`overflow-hidden border-t bg-ospi-red-deep/95 backdrop-blur-md transition-all duration-500 xl:hidden ${
          open ? "max-h-[80vh] border-ospi-gold/20 opacity-100" : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <nav aria-label="Navegación móvil" className={`flex flex-col px-6 py-4 ${open ? "" : "pointer-events-none"}`}>
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="border-b border-ospi-cream/10 py-3.5 font-serif text-xl text-ospi-cream/85 transition-colors duration-300 hover:text-ospi-gold"
            >
              {label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="mt-5 border border-ospi-gold/60 px-5 py-3 text-center text-[11px] uppercase tracking-[0.2em] text-ospi-gold transition-colors duration-300 hover:bg-ospi-gold hover:text-ospi-noir"
          >
            Cotizar evento
          </a>
        </nav>
      </div>
    </header>
  );
}
