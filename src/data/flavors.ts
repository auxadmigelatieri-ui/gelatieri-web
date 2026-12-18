import type { Flavor } from '../types';

const dir = `${import.meta.env.BASE_URL}images/sabores/`;

function flavor(id: string, name: string, italian: string, color: string, description: string, notes: string[]): Flavor {
  return { id, name, italian, color, scoop: `${dir}${id}.webp`, scoopSmall: `${dir}${id}-sm.webp`, description, notes };
}

// Colour of the disc behind the chosen scoop: a soft shade of the gelato itself. Dark ones get cream text.
export const FLAVORS: Flavor[] = [
  flavor('pistache', 'Pistache', 'Pistacchio', '#c8c58e', 'Pistache tostado y molido fino. Intenso, apenas salado, con el verde natural del fruto.', ['Pistache tostado', 'Sin colorantes']),
  flavor('vainilla', 'Vainilla', 'Vaniglia', '#eedfb4', 'Vaina de vainilla sobre base de leche fresca. Suave y perfumada, con los puntos de la semilla.', ['Vainilla en vaina', 'Leche fresca']),
  flavor('chocolate', 'Chocolate', 'Cioccolato', '#5e3420', 'Cacao oscuro con leche. Denso, poco dulce y con final amargo.', ['Cacao oscuro', 'Textura densa']),
  flavor('fresa', 'Fresa', 'Fragola', '#efb7b3', 'Fresa mexicana con trozos de fruta. Fresco, frutal y de color natural.', ['Fruta mexicana', 'Con trozos']),
  flavor('limon', 'Limón', 'Limone', '#efe4a0', 'Sorbete de limón. Ácido y limpio, ideal entre tiempos o con fruta.', ['Sorbete', 'Refrescante']),
  flavor('ferrero', 'Ferrero', 'Nocciola e cioccolato', '#7a4c2e', 'Avellana y chocolate con trozos crujientes, en una base cremosa.', ['Avellana', 'Chocolate']),
  flavor('dubai', 'Chocolate Dubái', 'Cioccolato Dubai', '#a9a762', 'Chocolate con crema de pistache y kataifi tostado, como el postre que todos buscan.', ['Pistache', 'Kataifi crujiente']),
  flavor('tiramisu', 'Tiramisú', 'Tiramisù', '#dcc6a6', 'Mascarpone, café y cacao en polvo, como el postre italiano.', ['Mascarpone', 'Café']),
  flavor('dulce-de-leche', 'Dulce de leche', 'Dulce de leche', '#dfb07a', 'Leche cocida a fuego lento hasta caramelizar, con vetas de dulce de leche.', ['Con vetas', 'Cremoso']),
  flavor('cafe', 'Café', 'Caffè', '#cdae8f', 'Café infusionado en la base de leche. Aromático y poco dulce.', ['Aromático', 'Poco dulce']),
  flavor('mango', 'Mango', 'Mango', '#f4b65a', 'Sorbete de mango maduro. Dulce, intenso y con el color de la fruta.', ['Sorbete', 'Fruta mexicana']),
  flavor('mascarpone', 'Mascarpone con frutti', 'Mascarpone e frutti di bosco', '#9e3a50', 'Crema de mascarpone con vetas de frutos rojos.', ['Mascarpone', 'Frutos rojos']),
];

export const MAX_SAMPLES = 4;
