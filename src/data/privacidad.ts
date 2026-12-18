import { CONTACT } from '../content';

/** Fill in razonSocial with the company's legal name; the notice adds it next to the trade name. */
export const RESPONSABLE = {
  nombreComercial: 'Gelatieri',
  razonSocial: '',
  domicilio: CONTACT.addressLines.join(', '),
  correo: CONTACT.emails[0],
  telefono: CONTACT.phoneDisplay,
} as const;

export const ACTUALIZACION = '17 de diciembre de 2026';

const quien = RESPONSABLE.razonSocial
  ? `${RESPONSABLE.nombreComercial}, nombre comercial de ${RESPONSABLE.razonSocial}`
  : RESPONSABLE.nombreComercial;

export type Bloque = string | { lista: readonly string[] } | { sub: string };

export interface Apartado {
  id: string;
  titulo: string;
  bloques: readonly Bloque[];
}

export const INTRO =
  'En Gelatieri cuidamos los datos que nos compartes. Este aviso explica qué datos pedimos, para qué los usamos, con quién los compartimos y cómo puedes ejercer tus derechos, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.';

export const APARTADOS: readonly Apartado[] = [
  {
    id: 'responsable',
    titulo: 'Quién es responsable de tus datos',
    bloques: [
      `${quien} (en adelante, «Gelatieri»), con domicilio en ${RESPONSABLE.domicilio}, es responsable del uso y la protección de tus datos personales.`,
      `Para cualquier tema relacionado con este aviso puedes escribirnos a ${RESPONSABLE.correo} o llamarnos al ${RESPONSABLE.telefono}.`,
    ],
  },
  {
    id: 'datos',
    titulo: 'Qué datos recabamos',
    bloques: [
      'Cuando llenas un formulario de este sitio o nos escribes por WhatsApp, correo o teléfono, podemos recabar:',
      {
        lista: [
          'Datos de identificación y contacto: nombre, nombre del restaurante, empresa o marca, teléfono o WhatsApp y correo electrónico.',
          'Datos de tu negocio: tipo de proyecto, volumen aproximado de consumo, zona de entrega, sabores de interés y lo que nos cuentes en tu mensaje.',
          'Si te conviertes en cliente: datos fiscales para facturar (razón social, RFC, domicilio fiscal y régimen) y datos de entrega.',
        ],
      },
      'No pedimos datos personales sensibles. Al enviarnos tus datos por cualquiera de estos medios, confirmas que leíste este aviso.',
    ],
  },
  {
    id: 'finalidades',
    titulo: 'Para qué usamos tus datos',
    bloques: [
      { sub: 'Finalidades necesarias para atenderte' },
      {
        lista: [
          'Responder tus solicitudes de cotización, de información o de visita a la fábrica.',
          'Preparar y enviar tu kit de muestras.',
          'Darte seguimiento por teléfono, WhatsApp o correo.',
          'Formalizar la relación comercial, surtir tus pedidos, facturar y cobrar.',
          'Atender aclaraciones sobre productos y entregas.',
        ],
      },
      { sub: 'Finalidades adicionales' },
      {
        lista: ['Enviarte novedades: nuevos sabores, temporadas y promociones.', 'Pedirte tu opinión sobre nuestro producto y nuestro servicio.'],
      },
      `Si no quieres que usemos tus datos para estas finalidades adicionales, escríbenos a ${RESPONSABLE.correo} en cualquier momento. Negarte no afecta los servicios que nos pides.`,
    ],
  },
  {
    id: 'compartimos',
    titulo: 'Con quién compartimos tus datos',
    bloques: [
      'No vendemos ni rentamos tus datos. Solo los compartimos cuando hace falta para atenderte:',
      {
        lista: [
          'Empresas de mensajería y paquetería, para entregar tus muestras y pedidos.',
          'Autoridades competentes, cuando una ley o una orden judicial nos lo requiera.',
        ],
      },
      'Estos casos no requieren tu consentimiento, porque son necesarios para cumplir lo que nos pides o lo que exige la ley.',
      'Los formularios de este sitio abren una conversación de WhatsApp con tu mensaje ya escrito. WhatsApp es un servicio de Meta que trata los datos de la conversación según su propia política de privacidad.',
    ],
  },
  {
    id: 'derechos',
    titulo: 'Tus derechos sobre tus datos',
    bloques: [
      'Tienes derecho a saber qué datos tenemos y cómo los usamos (acceso), a corregirlos si están mal o incompletos (rectificación), a pedir que los borremos (cancelación) y a oponerte a que los usemos para fines específicos (oposición). También puedes revocar tu consentimiento o limitar el uso de tus datos.',
      `Para hacerlo, escríbenos a ${RESPONSABLE.correo} con:`,
      {
        lista: [
          'Tu nombre y un medio para responderte.',
          'Una copia de tu identificación oficial o, si actúas en nombre de alguien más, el documento que acredite la representación.',
          'La descripción clara de los datos y del derecho que quieres ejercer.',
          'Cualquier dato o documento que nos ayude a encontrar tu información.',
        ],
      },
      'Te responderemos en un plazo máximo de 20 días hábiles. Si tu solicitud procede, la haremos efectiva dentro de los 15 días hábiles siguientes.',
    ],
  },
  {
    id: 'navegacion',
    titulo: 'Cookies y datos de navegación',
    bloques: [
      'Este sitio no usa cookies ni herramientas de rastreo o de publicidad.',
      'Las tipografías se cargan desde Google Fonts, un servicio que recibe datos técnicos de tu conexión, como la dirección IP, para poder mostrarlas. Como en cualquier sitio web, el servicio que lo aloja puede registrar datos técnicos de tu visita, como la dirección IP y el tipo de navegador, por motivos de seguridad.',
    ],
  },
  {
    id: 'cambios',
    titulo: 'Cambios a este aviso',
    bloques: [
      'Podemos actualizar este aviso por cambios en la ley, en nuestros servicios o en nuestra forma de trabajar. Publicaremos cualquier cambio en esta página, con su fecha de actualización.',
    ],
  },
  {
    id: 'autoridad',
    titulo: 'Si crees que no se respetaron tus derechos',
    bloques: [
      'Si consideras que no atendimos tu solicitud o que tus datos se usaron de forma indebida, puedes acudir a la autoridad en materia de protección de datos personales.',
    ],
  },
];
