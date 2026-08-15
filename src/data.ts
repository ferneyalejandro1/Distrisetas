/* ============================================================
   Datos del sitio — edita aquí el contenido
   (números, descripciones, testimonios, textos de WhatsApp)
   ============================================================ */

export const WHATSAPP = {
  number: "573016419429",
  display: "+57 301 641 9429",
  defaultText:
    "Hola, quisiera información sobre las setas frescas de Distribuidora Setas.",
};

export function waLink(text: string): string {
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(text)}`;
}

export interface Producto {
  id: string;
  name: string;
  scientific: string;
  desc: string;
  art: string;
  presentations: string[];
}

export const PRODUCTOS: Producto[] = [
  {
    id: "champinon",
    name: "Champiñón",
    scientific: "Agaricus bisporus",
    desc: "El clásico de todas las cocinas. Sabor suave y textura firme, perfecto para guisos, salteados, pizzas y cremas.",
    art: "mush-champignon",
    presentations: ["250 g", "500 g", "1 kg"],
  },
  {
    id: "orellana",
    name: "Orellana",
    scientific: "Pleurotus ostreatus",
    desc: "Sabor delicado y cuerpo carnoso. Ideal para salteados, woks, sopas y recetas gourmet.",
    art: "mush-orellana",
    presentations: ["250 g", "500 g", "1 kg"],
  },
  {
    id: "crimini",
    name: "Crimini",
    scientific: "Agaricus bisporus (baby bella)",
    desc: "Prima de la portobello: aroma más intenso y sabor profundo. Perfecta para asados, rellenos y salsas.",
    art: "mush-crimini",
    presentations: ["250 g", "500 g", "1 kg"],
  },
];

export const MESSAGES = {
  cotizarPerProducto: (name: string, pres: string): string =>
    `Hola, quiero cotizar ${name} en presentación de ${pres} (empacado al vacío).`,
  mayor:
    "¿Necesitas volúmenes para restaurante, fruver o tienda? Escríbenos por WhatsApp y te damos precios al mayor y rutas de entrega.",
  pedido:
    "Hola, quiero hacer un pedido de setas frescas de Distribuidora Setas.",
  zona:
    "Hola, quiero consultar la zona de entrega y las rutas de su distribuidora.",
};

export interface Beneficio {
  icon: string;
  title: string;
  desc: string;
}

export const BENEFICIOS: Beneficio[] = [
  {
    icon: "icon-timer",
    title: "Más vida útil",
    desc: "El empacado al vacío conserva la frescura y el sabor por mucho más tiempo.",
  },
  {
    icon: "icon-leaf",
    title: "Frescura garantizada",
    desc: "Empacamos el mismo día de cosecha: lo que recibes es lo recién cortado.",
  },
  {
    icon: "icon-snowflake",
    title: "Cadena en frío",
    desc: "Transporte y almacenamiento refrigerados de principio a fin.",
  },
  {
    icon: "icon-layers",
    title: "Porciones exactas",
    desc: "Presentaciones de 250 g, 500 g y 1 kg para pedir justo lo que necesitas.",
  },
  {
    icon: "icon-chefhat",
    title: "Para profesionales",
    desc: "Volúmenes y rutas pensadas para restaurantes, fruver y mercados.",
  },
  {
    icon: "icon-chat",
    title: "Pedido en minutos",
    desc: "Un solo mensaje de WhatsApp y coordinamos entrega o recogida.",
  },
];

export interface Paso {
  title: string;
  desc: string;
}

export const PASOS: Paso[] = [
  {
    title: "Elige tu seta",
    desc: "Selecciona el producto y la presentación que necesitas (250 g, 500 g o 1 kg).",
  },
  {
    title: "Escríbenos",
    desc: "Envíanos tu pedido por WhatsApp y te confirmamos disponibilidad y precios.",
  },
  {
    title: "Recibe o recoge",
    desc: "Coordinamos entrega en tu zona o recogida programada.",
  },
];

export interface Audiencia {
  icon: string;
  title: string;
  desc: string;
}

export const AUDIENCIA: Audiencia[] = [
  {
    icon: "icon-chef",
    title: "Restaurantes y chefs",
    desc: "Calidad constante para tus platillos y menús.",
  },
  {
    icon: "icon-store",
    title: "Fruver y tiendas",
    desc: "Exhibe setas frescas con buena vida útil.",
  },
  {
    icon: "icon-users",
    title: "Mercados y distribuidores",
    desc: "Volúmenes al mayor con entrega programada.",
  },
  {
    icon: "icon-home",
    title: "Cocinas en casa",
    desc: "Porciones de 250 g y 500 g ideales para tu cocina.",
  },
];

/* ============================================================
   TESTIMONIOS (EJEMPLO — editable)
   Reemplaza con reseñas reales de tus clientes antes de publicar.
   ============================================================ */
export interface Testimonio {
  quote: string;
  nombre: string;
  rol: string;
}

export const TESTIMONIOS: Testimonio[] = [
  {
    quote:
      "La calidad ha sido constante desde el primer pedido. Nos llega fresca y perfectamente empacada.",
    nombre: "Chef",
    rol: "Restaurante local",
  },
  {
    quote:
      "Empacan en las presentaciones exactas que necesito para la vitrina. Muy práctica la recorrida por WhatsApp.",
    nombre: "Encargada",
    rol: "Tienda fruver",
  },
  {
    quote:
      "El champiñón duró fresco toda la semana en la nevera. Pedir por WhatsApp fue rapidísimo.",
    nombre: "Cliente",
    rol: "Cocina en casa",
  },
];

export const NOTE_TESTIMONIOS =
  "Testimonios de ejemplo: edítalos en src/data.ts con reseñas reales de tus clientes.";