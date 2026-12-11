import { motion } from "framer-motion";

const layers = [
  { k: "01", words: ["Brasa", "&", "Mantel"], sub: "Catering de autor" },
  { k: "02", words: ["Fuego."], sub: "Cocina viva, al momento" },
  { k: "03", words: ["Mesa."], sub: "Cada detalle, en su lugar" },
  { k: "04", words: ["Momentos."], sub: "Que tus invitados recuerdan" },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Intro() {
  return (
    <div aria-label="Presentación">
      {layers.map((l, i) => (
        <section key={l.k} className="relative h-screen flex items-center justify-center overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 1.08 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ amount: 0.6 }}
            transition={{ duration: 1.4, ease }}
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(circle at 50% ${40 + i * 5}%, hsl(var(--catering-gold) / 0.14), transparent 60%)` }}
          />
          <motion.div
            className="relative text-center px-6"
            initial="hidden"
            whileInView="show"
            viewport={{ amount: 0.6 }}
            variants={{ show: { transition: { staggerChildren: 0.18 } } }}
          >
            <motion.p
              variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }}
              className="text-[hsl(var(--catering-gold))] font-mono text-xs tracking-[0.4em] mb-8"
            >
              {l.k} / 04
            </motion.p>
            <h2 className="text-6xl md:text-[9rem] font-bold leading-[0.9] tracking-tight">
              {l.words.map((w) => (
                <span key={w} className="inline-block overflow-hidden align-bottom mx-2">
                  <motion.span
                    className="inline-block"
                    variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 1, ease } } }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </h2>
            <motion.div
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1, ease } } }}
              className="mx-auto my-8 h-px w-24 origin-center bg-[hsl(var(--catering-gold))]"
            />
            <motion.p
              variants={{ hidden: { opacity: 0 }, show: { opacity: 0.8, transition: { duration: 1 } } }}
              className="uppercase tracking-[0.35em] text-xs md:text-sm"
            >
              {l.sub}
            </motion.p>
          </motion.div>
          {i === 0 && (
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute bottom-10 text-xs tracking-[0.4em] uppercase opacity-60"
            >
              Desliza ↓
            </motion.div>
          )}
        </section>
      ))}
    </div>
  );
}
