export const CONTACT = {
  whatsapp: '525530491823',
  phoneDisplay: '+52 55 3049 1823',
  emails: ['cliente@gelatieri.com', 'rodolfo@gelatieri.com'],
  addressLines: ['Norte 79 B No. 117, Col. Un Hogar Para Cada Trabajador', 'Azcapotzalco, C.P. 02060, Ciudad de México'],
  hours: 'Lunes a viernes, 8:00 a 17:30 h',
} as const;

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${CONTACT.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const NAV = [
  { id: 'historia', label: 'Historia' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'por-que', label: 'Por qué Gelatieri' },
  { id: 'sabores', label: 'Sabores' },
  { id: 'contacto', label: 'Contacto' },
] as const;

export const HERO = {
  tagline: 'Gelato artesanal, listo para tu negocio.',
  text: 'Elaboramos helado con recetas italianas e ingredientes naturales. Surtimos a restaurantes, hoteles y cadenas, y fabricamos helado con tu propia marca.',
  film: 'Elaboramos helado con recetas italianas e\u00a0ingredientes naturales. Llevamos 20 años perfeccionando el arte del gelato.',
  benefits: [
    'Ingredientes 100 % naturales',
    'Sin grasas vegetales',
    'Recetas italianas',
    'Fruta fresca mexicana',
    'Opciones sin azúcar',
    'Entrega en frío',
  ],
  cards: [
    { label: '20 años de oficio', title: 'Desde 2006', text: 'Gelato con técnica italiana hecho en México' },
    { label: 'Entrega refrigerada', title: 'Siempre en frío', text: 'Entregas programadas en CDMX y envíos a toda la República' },
  ],
} as const;

export const STORY = {
  lead: 'Nacimos con una idea sencilla: que los restaurantes de México tuvieran un helado de verdad, hecho con ingredientes reales y recetas italianas.',
  kicker: 'Cómo empezó',
  title: 'De una fábrica a cerca de 200 clientes',
  statement:
    'El postre es lo último que se prueba en una comida y lo que más se recuerda. Por eso, desde 2006, hacemos helado para quienes cuidan cada detalle de su cocina.',
  body: [
    'Gelatieri nació de un grupo de empresarios y diseñadores mexicanos con una meta clara: producir el mejor helado tipo italiano hecho en México. Unimos la tradición heladera más clásica con técnicas modernas de producción, y nunca dejamos de experimentar.',
    'Hoy nuestro gelato llega a restaurantes, hoteles, cafeterías y marcas de todo el país. Queremos que la cocina mexicana se encuentre con lo mejor de la tradición del helado, y que cada cliente lo disfrute con todos los sentidos.',
  ],
  stats: [
    { value: 20, label: 'Años elaborando gelato', suffix: '' },
    { value: 200, prefix: '~', label: 'Clientes activos en México' },
    { value: 60, suffix: '+', label: 'Sabores en catálogo' },
    { value: 100000, suffix: ' L', label: 'Capacidad mensual en dos plantas' },
  ],
  values: [
    {
      title: 'Ingredientes puros',
      text: 'Leche fresca, fruta de temporada y pastas importadas de Italia. Sin grasas vegetales ni colorantes.',
    },
    {
      title: 'Calidad constante',
      text: 'Misma fórmula y mismo control en cada lote. El helado que pruebas hoy es el que recibes siempre.',
    },
    {
      title: 'Ritmo de cocina',
      text: 'Cumplimos horarios, cuidamos la cadena de frío y nos ajustamos a tu volumen.',
    },
    {
      title: 'Técnica italiana, origen mexicano',
      text: 'Recetas de la tradición heladera italiana con fruta de productores locales.',
    },
  ],
} as const;

/** Archive strip (Babbi): our own factory photos in a cacao duotone */
export const ARCHIVE = [
  { src: 'fachada', alt: 'Fachada de Gelatieri, la fábrica del helado, de noche' },
  { src: 'maquinas', alt: 'Mantecadoras italianas alineadas en la fábrica' },
  { src: 'ventana', alt: 'Heladeros trabajando en la fábrica, vistos desde el ventanal' },
  { src: 'pesado', alt: 'Ingredientes pesados a mano' },
  { src: 'C0041_3', alt: 'Base de leche vertida en la olla' },
  { src: 'mantecado', alt: 'Helado saliendo de la mantecadora' },
  { src: 'camara', alt: 'Charolas de helado en la cámara de frío' },
  { src: 'copa', alt: 'Bola de helado servida en copa' },
] as const;

/** Lucciano's "maestro" band: textures that change on their own */
export const TEXTURES = [
  { src: 'textura-frutos', caption: 'Fruta entera en la base' },
  { src: 'textura-cafe', caption: 'Variegato de chocolate' },
  { src: 'textura-chocolate', caption: 'Chocolate integrado a mano' },
  { src: 'textura-vainilla', caption: 'Alisado a mano en la charola' },
  { src: 'textura-pure', caption: 'Fruta roja recién molida' },
  { src: 'textura-extraccion', caption: 'Denso desde la máquina' },
  { src: 'textura-mango', caption: 'Pulpa de fruta' },
  { src: 'textura-crema', caption: 'Leche y crema frescas' },
  { src: 'textura-cinta', caption: 'Recién salido de la mantecadora' },
] as const;

export const PRODUCT_LINES = [
  {
    id: 'premium',
    name: 'Premium',
    title: 'Línea Premium',
    seal: 'Más solicitada',
    text: 'Pastas importadas de Italia, fruta fresca de temporada y vainilla de Madagascar en vaina. Para menús de autor y hoteles boutique.',
    points: ['Ingredientes de origen importado', 'Sabores exclusivos a medida', 'Ideal para menús de autor y hoteles boutique', 'Densidad y textura de gelato auténtico'],
    cta: { label: 'Cotizar línea Premium', action: 'quote' },
  },
  {
    id: 'comercial',
    name: 'Comercial',
    title: 'Línea Comercial',
    text: 'El equilibrio entre calidad y costo. La elección de restaurantes y cafeterías que quieren servir algo superior sin complicarse.',
    points: ['Ingredientes naturales', 'Más de 25 sabores disponibles', 'Buena relación calidad-precio'],
    cta: { label: 'Pedir muestras', action: 'samples' },
  },
  {
    id: 'industrial',
    name: 'Industrial',
    title: 'Línea Industrial',
    text: 'Para negocios de alto volumen que necesitan un helado confiable a precio competitivo. Sabores clásicos con textura consistente.',
    points: ['Precio por volumen', 'Sabores populares siempre disponibles'],
    cta: { label: 'Solicitar cotización', action: 'quote' },
  },
] as const;

export const SERVICES = [
  {
    id: 'suministro',
    label: 'Suministro',
    title: 'Restaurantes, hoteles y cadenas',
    text: 'Te surtimos helado listo para servir en cubetas profesionales. Tú solo necesitas un congelador; nosotros cuidamos la producción, la calidad y la entrega en frío.',
    points: [
      ['Entregas programadas', 'Cada semana, en frío y a tiempo.'],
      ['Listo para servir', 'Sale de la cubeta con la textura correcta.'],
      ['Costo claro por porción', 'Para que el postre deje margen.'],
      ['CDMX y República', 'Valle de México y envíos refrigerados a todo el país.'],
    ],
    cta: 'samples',
  },
  {
    id: 'maquila',
    label: 'Maquila y marca propia',
    title: 'Tu marca de helado, hecha aquí',
    text: 'Desarrollamos la receta, la producimos y la envasamos con tu etiqueta, lista para vender. Todo bajo acuerdo de confidencialidad.',
    points: [
      ['Tu receta o la nuestra', 'Creamos sabores exclusivos o fabricamos tu fórmula.'],
      ['Lotes desde 50 litros', 'Empieza con un piloto y escala después.'],
      ['Etiquetado en regla', 'Asesoría para cumplir la NOM-051.'],
      ['Varios formatos', 'Vasquetas, litros, cubetas o vasos individuales.'],
    ],
    cta: 'quote',
  },
] as const;

export const FAQS = [
  {
    q: '¿Cuál es el pedido mínimo?',
    a: 'Para restaurantes y cafeterías en la Ciudad de México, dos cubetas (de 8 a 10 litros), con sabores combinados. Para maquila o marca propia empezamos con lotes de prueba desde 50 litros.',
  },
  {
    q: '¿Cómo llega el helado en buenas condiciones?',
    a: 'Sale de nuestra cámara de frío en vehículos refrigerados y se entrega en mano a tu equipo. Fuera de la Ciudad de México usamos transporte refrigerado especializado con hielo seco.',
  },
  {
    q: '¿Pueden crear un sabor exclusivo?',
    a: 'Sí. Desarrollamos sabores con ingredientes locales o recetas de autor, bajo acuerdo de confidencialidad para que la fórmula sea solo tuya.',
  },
  {
    q: '¿Cada cuánto entregan?',
    a: 'En la Ciudad de México y zona metropolitana, cada semana, con opción de entregas urgentes. En el interior de la República la frecuencia depende del volumen y la ruta; normalmente es quincenal o mensual.',
  },
  {
    q: '¿Tienen opciones sin azúcar o veganas?',
    a: 'Sí. Tenemos líneas sin azúcar, endulzadas con sucralosa, veganas y kosher, con la misma textura que el resto del catálogo.',
  },
  {
    q: '¿Qué normas cumplen?',
    a: 'Operamos bajo la NOM-243 para productos lácteos y helados, con control de calidad por lote. Si vendes al público con tu marca, te asesoramos con el etiquetado conforme a la NOM-051.',
  },
  {
    q: '¿Cómo empiezo?',
    a: 'Escríbenos por WhatsApp o con el formulario. Te enviamos un kit de muestras sin costo; eliges sabores y acordamos volumen, presentación y frecuencia. Después empezamos a surtirte.',
  },
] as const;

export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'] as const;
