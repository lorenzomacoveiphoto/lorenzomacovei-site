// Borderless Guides · data shared by the guide cards and the header map.
import { articles, byGuideOrder } from './journal';

export const list = articles.filter((a) => a.type === 'guide' && !a.draft).sort(byGuideOrder);

// Wild Sam poster treatment: an oversized destination word sits behind the
// framed photo. Short, iconic place name per guide (falls back to meta).
const posterWord: Record<string, string> = {
  'guaviare': 'Guaviare',
  'choco': 'Chocó',
  'raja-ampat': 'Raja Ampat',
  'w-trek': 'Patagonia',
};
export const posterOf = (a: { id: string; meta: string }) =>
  posterWord[a.id] ?? (a.meta.split('·')[0] ?? '').trim();
export const hookOf = (a: { meta: string }) => (a.meta.split('·')[0] ?? '').trim();

// Cloudinary covers: cap the delivered width
export const sized = (url: string, w: number) => url.replace('/upload/', `/upload/c_limit,w_${w}/`);

export const mapStrings = {
  en:{close:'Close',map:'Map',field:'The field map',title:'Where the guides go',open:'Open guide',soon:'Coming soon',save:'Save guide',saved:'Saved',routes:'Saved routes',all:'All guides',empty:'Save a route from a guide card to see it here.'},
  it:{close:'Chiudi',map:'Mappa',field:'Mappa di viaggio',title:'Le mete delle guide',open:'Apri la guida',soon:'In arrivo',save:'Salva guida',saved:'Salvato',routes:'Percorsi salvati',all:'Tutte le guide',empty:'Salva un percorso dalla scheda di una guida per vederlo qui.'},
  es:{close:'Cerrar',map:'Mapa',field:'Mapa de viaje',title:'Destinos de las guías',open:'Abrir guía',soon:'Próximamente',save:'Guardar guía',saved:'Guardada',routes:'Rutas guardadas',all:'Todas las guías',empty:'Guarda una ruta desde la ficha de una guía para verla aquí.'}
};

export const nation: Record<string, string> = { 'w-trek': '152', guaviare: '170', choco: '170', 'raja-ampat': '360' };
export const countryNames = (lang: string): Record<string, string> => ({ '152': lang === 'it' ? 'Cile' : 'Chile', '170': 'Colombia', '360': 'Indonesia' });
export const bookmark = 'M5 3H19V22L12 17L5 22Z';
