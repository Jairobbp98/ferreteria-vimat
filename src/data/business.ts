export const business = {
  name: 'Ferretería Vimat',
  phone: '7832-7336',
  internationalPhone: '+50578327336',
  address: 'De donde fue el Banco Popular Monseñor Lezcano, 3 cuadras abajo y 1½ al sur, casa 1087.',
  neighborhood: 'Batahola Norte',
  city: 'Managua',
  facebook: 'https://www.facebook.com/profile.php?id=61555403567337',
};

export const whatsapp = `https://wa.me/${business.internationalPhone.slice(1)}`;

export function whatsappLink(message: string) {
  return `${whatsapp}?text=${encodeURIComponent(message)}`;
}

export const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  [business.name, business.address, business.neighborhood, business.city, 'Nicaragua'].join(', '),
)}`;

export const categoryIds = [
  'construccion', 'fontaneria', 'electricidad', 'iluminacion', 'herramientas', 'ceramicas', 'pintura',
] as const;

export const categories: Record<typeof categoryIds[number], { label: string; description: string }> = {
  construccion: { label: 'Construcción', description: 'Materiales para obra' },
  fontaneria: { label: 'Fontanería', description: 'Tuberías y conexiones' },
  electricidad: { label: 'Electricidad', description: 'Instalaciones eléctricas' },
  iluminacion: { label: 'Iluminación', description: 'Soluciones de luz' },
  herramientas: { label: 'Herramientas', description: 'Arreglos y proyectos' },
  ceramicas: { label: 'Cerámicas', description: 'Pisos y revestimientos' },
  pintura: { label: 'Pintura', description: 'Renová tus espacios' },
};

export const brands = [
  { name: 'DeWalt', logo: 'dewalt.webp', width: 384, height: 147 },
  { name: 'Truper', logo: 'truper.svg', width: 200, height: 113 },
  { name: 'bticino', logo: 'bticino.svg', width: 230, height: 48 },
  { name: 'Stanley', logo: 'stanley.webp', width: 384, height: 101 },
  { name: 'Pretul', logo: 'pretul.svg', width: 124, height: 40 },
  { name: 'Eagle', logo: 'eagle.svg', width: 250, height: 80 },
  { name: 'Sylvania', logo: 'sylvania.svg', width: 229, height: 43 },
  { name: 'ComfortStar', logo: 'comfortstar.webp', width: 360, height: 69 },
];

export const services = [
  { title: 'Remodelaciones', description: 'Contanos qué espacio querés renovar y qué tenés en mente.' },
  { title: 'Instalación de aires acondicionados', description: 'Consultá la instalación y los requisitos para tu espacio.' },
  { title: 'Mantenimiento de aires acondicionados', description: 'Coordiná una revisión para mantener tu equipo en buen estado.' },
];

export const questions = [
  {
    title: '¿Cómo consulto precios y disponibilidad?',
    answer: 'Agregá los productos y cantidades a tu cotización. Al continuar en WhatsApp, la tienda podrá confirmarte el precio y la disponibilidad.',
  },
  {
    title: '¿Puedo cotizar algo que no veo en el catálogo?',
    answer: 'Sí. Escribí qué necesitás en el campo de mensaje. Podés incluir cantidades, medidas o marcas de referencia.',
  },
  {
    title: '¿Ofrecen instalación y mantenimiento de aire?',
    answer: 'Sí. Consultá por WhatsApp la instalación o el mantenimiento. Si conocés la marca y el modelo del equipo, incluilos en la consulta.',
  },
];
