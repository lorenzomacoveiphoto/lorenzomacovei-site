// Luogo Comune / Common Place: pictures and words for the homepage, the project page and the manifesto.
// The title is always both languages, Italian first. Pictures live in public/luogo-comune/.
export type L = 'en' | 'it' | 'es';
export const TITLE = 'Luogo Comune / Common Place';
export const base = (l: string) => `/${l}/luogo-comune`;

// Upright pictures; the others are landscape (3:2).
const upright = new Set(['window', 'straps', 'berths', 'hammocks', 'railing', 'boxes']);
export const ratio = (n: string) => (upright.has(n) ? 0.67 : 1.5);
export const big = (n: string) => `/luogo-comune/${n}.jpg`;
export const small = (n: string) => `/luogo-comune/s/${n}.jpg`;
// the small file for phones and the big one for large screens, so a phone does not download the big one
export const srcset = (n: string) => (ratio(n) < 1 ? `${small(n)} 733w, ${big(n)} 1333w` : `${small(n)} 1100w, ${big(n)} 2000w`);

export const alt: Record<string, string> = {
  window: 'A man seen through a train window', tram: 'A woman asleep on a tram',
  bank: 'Bank of China headrests on a train in Laos', hammocks: 'Hammocks on an Amazon river boat',
  exit: 'Two people stepping off a train', boxes: 'A man carrying boxes on an Amazon river boat',
};
export const altOf = (n: string) => alt[n] ?? 'Luogo Comune / Common Place';

export const rows = [
  ['window', 'platform', 'straps', 'tram', 'berths', 'wrapped'],
  ['hammocks', 'dock', 'boxes', 'meal', 'women', 'girl'],
  ['seller', 'bank', 'legs', 'railing', 'exit'],
];

// Project page compositions: [picture, left, top, width, speed], in % of the page width.
// The order reads as a journey: departure, the crowd, sleep, meals, faces, luggage, the window, the way out.
export const scenes: [string, number, number, number, number][][] = [
  [['platform', 4, 6, 54, 0.04], ['straps', 63, 2, 32, 0.11], ['tram', 30, 56, 58, 0.07]],
  [['berths', 6, 4, 35, 0.11], ['wrapped', 45, 28, 51, 0.04]],
  [['hammocks', 59, 3, 36, 0.04], ['women', 4, 12, 50, 0.11], ['meal', 16, 62, 60, 0.07]],
  [['girl', 38, 4, 58, 0.04], ['legs', 4, 52, 56, 0.1]],
  [['bank', 4, 4, 50, 0.1], ['seller', 36, 46, 60, 0.07]],
  [['dock', 4, 8, 56, 0.04], ['boxes', 66, 6, 28, 0.1]],
  [['window', 5, 4, 28, 0.04], ['railing', 66, 16, 26, 0.1]],
  [['exit', 20, 8, 62, 0.05]],
];

export const copy = {
  en: {
    label: 'Project 01 · since 2025',
    text: 'Stations and carriages are made to be passed through. People sleep there, eat there, look at each other. An ongoing project on how a commute becomes a place.',
    whole: 'The whole project', all: 'See all of it', readManifesto: 'Read the manifesto',
    pictures: 'Pictures', manifesto: 'Manifesto',
    archive: 'Archive', openArchive: 'Open the archive', about: 'About', more: 'Read more', contact: 'Contact',
    line: 'I travel for the stories that don’t make it to the feed.',
  },
  it: {
    label: 'Progetto 01 · dal 2025',
    text: 'Stazioni e carrozze sono fatte per essere attraversate. Le persone ci dormono, ci mangiano, si guardano. Un progetto in corso su come un tragitto diventa un luogo.',
    whole: 'Tutto il progetto', all: 'Guarda tutto', readManifesto: 'Leggi il manifesto',
    pictures: 'Foto', manifesto: 'Manifesto',
    archive: 'Archivio', openArchive: 'Apri l’archivio', about: 'Chi sono', more: 'Leggi tutto', contact: 'Contatti',
    line: 'Viaggio per le storie che non arrivano al feed.',
  },
  es: {
    label: 'Proyecto 01 · desde 2025',
    text: 'Las estaciones y los vagones están hechos para pasar de largo. La gente duerme en ellos, come, se mira. Un proyecto en curso sobre cómo un trayecto se convierte en un lugar.',
    whole: 'El proyecto completo', all: 'Verlo todo', readManifesto: 'Leer el manifiesto',
    pictures: 'Fotos', manifesto: 'Manifiesto',
    archive: 'Archivo', openArchive: 'Abrir el archivo', about: 'Sobre mí', more: 'Leer más', contact: 'Contacto',
    line: 'Viajo por las historias que no llegan al feed.',
  },
};

// Archive place names that change with the language.
export const placeNames: Record<string, Partial<Record<L, string>>> = {
  Japan: { it: 'Giappone', es: 'Japón' }, China: { it: 'Cina' }, Amazon: { it: 'Amazzonia', es: 'Amazonia' },
  'New York': { es: 'Nueva York' }, Egypt: { it: 'Egitto', es: 'Egipto' }, Iceland: { it: 'Islanda', es: 'Islandia' },
  'Asia Pacific': { it: 'Asia Pacifico', es: 'Asia Pacífico' }, Thailand: { it: 'Thailandia', es: 'Tailandia' },
  Europe: { it: 'Europa', es: 'Europa' }, Ocean: { it: 'Oceano', es: 'Océano' }, Brazil: { it: 'Brasile', es: 'Brasil' },
  Milano: { es: 'Milán' }, Rome: { it: 'Roma', es: 'Roma' }, Athens: { it: 'Atene', es: 'Atenas' }, Cairo: { it: 'Il Cairo', es: 'El Cairo' },
};
