import table from "@/assets/catering/hero.jpg";
import chef from "@/assets/catering/chef.jpg";

export const imagery = { table, chef, about: "/images/ospi/nosotros.jpg" };
export const navigation = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "servicios", label: "Servicios" },
  { id: "menus", label: "Menús" },
  { id: "galeria", label: "Galería" },
  { id: "contacto", label: "Contacto" },
];
export const pillars = ["Gastronomía de autor", "Planeación a medida", "Montaje & logística", "Servicio en cada detalle"];
export const capabilities = [
  { number: "01", title: "Gastronomía", description: "Menús personalizados, producto de temporada y una presentación que acompaña el estilo de tu celebración." },
  { number: "02", title: "Logística", description: "Planeación de tiempos, organización del montaje y coordinación de los recursos del evento." },
  { number: "03", title: "Servicio", description: "Un equipo atento a la cocina, la mesa y el desarrollo de cada momento, de principio a fin." },
];
export const services = [
  { number: "01", title: "Bodas", description: "Diseñamos la experiencia gastronómica y coordinamos el montaje y el servicio para que puedan vivir su día con tranquilidad.", detail: "Una celebración muy suya" },
  { number: "02", title: "Eventos corporativos", description: "Catering, organización y logística para encuentros de empresa. Una experiencia cuidada que también representa a tu marca.", detail: "Encuentros con propósito" },
  { number: "03", title: "Celebraciones privadas", description: "Transformamos una ocasión especial en un encuentro bien pensado: del menú y la mesa a la coordinación de cada detalle.", detail: "El placer de ser anfitrión" },
];
export const menus = [
  { title: "Cóctel & bocados", tag: "Para compartir", description: "Pequeñas creaciones, grandes conversaciones. Bocados de autor y estaciones para disfrutar sin prisa.", items: ["Canapés de temporada", "Bocados fríos y calientes", "Estaciones gastronómicas"], featured: false },
  { title: "Experiencia a la mesa", tag: "Para celebrar", description: "Una propuesta por tiempos, donde cada plato encuentra su lugar y cada detalle acompaña la ocasión.", items: ["Entradas de autor", "Plato principal a elección", "Un final dulce"], featured: true },
  { title: "Brunch & encuentros", tag: "Para comenzar", description: "Mañanas que merecen una buena mesa. Una selección fresca y cercana para empezar de otra manera.", items: ["Panadería y repostería", "Fruta y preparaciones frescas", "Café y bebidas de la casa"], featured: false },
];
export const gallery = [
  { src: imagery.table, alt: "Canapés y montaje de una mesa para una celebración", caption: "La mesa como punto de encuentro", number: "01", className: "", imageClassName: "aspect-[5/4]" },
  { src: imagery.chef, alt: "Chef cuidando los últimos detalles del emplatado", caption: "La intención en cada detalle", number: "02", className: "md:pt-20", imageClassName: "aspect-square" },
];
export const steps = [
  { number: "01", title: "Conocemos tu idea", description: "Escuchamos qué celebras, dónde y con quién. Definimos juntos el estilo y las necesidades del encuentro." },
  { number: "02", title: "Diseñamos el conjunto", description: "Integramos menú, montaje, tiempos y logística en una propuesta que responde a tu evento." },
  { number: "03", title: "Coordinamos cada momento", description: "Nuestro equipo acompaña la ejecución, la cocina y el servicio para que tú puedas disfrutar de tus invitados." },
];
