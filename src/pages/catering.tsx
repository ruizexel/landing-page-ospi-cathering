import hero from "@/assets/catering/hero.jpg";
import chef from "@/assets/catering/chef.jpg";
import { Helmet } from "react-helmet-async";
import Intro from "@/components/catering/intro";

const BRAND = "Brasa & Mantel";

const services = [
  { n: "01", t: "Eventos corporativos", d: "Desayunos, coffee breaks y cenas de gala para tu empresa." },
  { n: "02", t: "Bodas y celebraciones", d: "Menús a medida, montaje de mesas y servicio de meseros." },
  { n: "03", t: "Fiestas privadas", d: "Cumpleaños, bautizos y reuniones con estaciones de comida." },
  { n: "04", t: "Box & delivery", d: "Cajas gourmet listas para compartir, entregadas a tiempo." },
];

const steps = [
  { t: "Cuéntanos tu evento", d: "Fecha, invitados y estilo." },
  { t: "Diseñamos tu menú", d: "Degustación y propuesta personalizada." },
  { t: "Nos encargamos de todo", d: "Cocina, montaje, servicio y limpieza." },
];

const red = "bg-[hsl(var(--catering-red))]";
const cream = "text-[hsl(var(--catering-cream))]";
const gold = "text-[hsl(var(--catering-gold))]";

export default function Catering() {
  return (
    <div className={`${red} ${cream} min-h-screen`} style={{ fontFamily: "'Inter Tight', system-ui, sans-serif" }}>
      <Helmet>
        <title>{BRAND} — Catering para eventos</title>
        <meta name="description" content="Catering para bodas, empresas y fiestas privadas. Menús a medida y servicio completo." />
      </Helmet>

      <Intro />

      <header className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6">
        <span className="text-xl font-bold tracking-tight">{BRAND}</span>
        <nav className="hidden md:flex gap-8 text-sm opacity-90">
          <a href="#presentacion">Presentación</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a href="#contacto" className={`rounded-full bg-[hsl(var(--catering-cream))] px-5 py-2 text-sm font-semibold text-[hsl(var(--catering-red))]`}>
          Cotizar
        </a>
      </header>

      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6 pt-10 pb-20">
        <div>
          <p className={`${gold} uppercase tracking-[0.3em] text-xs mb-5`}>Catering & eventos</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] mb-6">Sabores que hacen inolvidable tu evento</h1>
          <p className="text-lg opacity-85 mb-8 max-w-md">Cocina de autor, servicio impecable y cada detalle cuidado, de 20 a 500 invitados.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#contacto" className="rounded-full bg-[hsl(var(--catering-cream))] px-7 py-3 font-semibold text-[hsl(var(--catering-red))]">Pide tu cotización</a>
            <a href="#presentacion" className="rounded-full border border-[hsl(var(--catering-cream)/0.5)] px-7 py-3 font-semibold">Conócenos</a>
          </div>
        </div>
        <img src={hero} alt="Mesa de catering con canapés gourmet" className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]" />
      </section>

      <section id="presentacion" className="bg-[hsl(var(--catering-red-deep))]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center px-6 py-24">
          <img src={chef} alt="Chef emplatando para un evento" className="rounded-3xl w-full object-cover aspect-[4/3]" />
          <div>
            <p className={`${gold} uppercase tracking-[0.3em] text-xs mb-4`}>Presentación</p>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Somos {BRAND}</h2>
            <p className="opacity-85 mb-4">Nacimos de la pasión por reunir a las personas alrededor de una buena mesa. Nuestro equipo de chefs y anfitriones transforma ingredientes frescos y locales en experiencias que tus invitados recordarán.</p>
            <p className="opacity-85 mb-8">Te acompañamos desde la primera idea hasta el último plato servido, para que tú solo disfrutes.</p>
            <div className="grid grid-cols-3 gap-6">
              {[["+800", "eventos"], ["12", "años"], ["4.9★", "valoración"]].map(([a, b]) => (
                <div key={b}><div className={`${gold} text-3xl font-bold`}>{a}</div><div className="text-sm opacity-75">{b}</div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Nuestros servicios</h2>
        <div className="grid md:grid-cols-2 gap-px bg-[hsl(var(--catering-cream)/0.2)] rounded-3xl overflow-hidden">
          {services.map((s) => (
            <div key={s.n} className={`${red} p-8`}>
              <span className={`${gold} text-sm font-mono`}>{s.n}</span>
              <h3 className="text-2xl font-semibold mt-2 mb-2">{s.t}</h3>
              <p className="opacity-80">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-4xl font-bold mb-10">Así trabajamos</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={s.t} className="border-t border-[hsl(var(--catering-cream)/0.3)] pt-6">
              <div className={`${gold} text-5xl font-bold mb-3`}>{i + 1}</div>
              <h3 className="text-xl font-semibold mb-1">{s.t}</h3>
              <p className="opacity-80">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contacto" className="bg-[hsl(var(--catering-cream))] text-[hsl(var(--catering-red-deep))]">
        <div className="max-w-4xl mx-auto text-center px-6 py-24">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">¿Tienes un evento en mente?</h2>
          <p className="text-lg mb-8 opacity-80">Escríbenos y te enviamos una propuesta en menos de 24 horas.</p>
          <a href="mailto:hola@brasaymantel.com" className={`${red} ${cream} inline-block rounded-full px-8 py-4 font-semibold`}>hola@brasaymantel.com</a>
        </div>
      </section>

      <footer className="text-center text-sm opacity-70 py-8">© {new Date().getFullYear()} {BRAND}. Todos los derechos reservados.</footer>
    </div>
  );
}
