import { existsSync } from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { showreaderBooks } from '../data/showreaderData';

export type StoryKind = 'cronica' | 'diario' | 'dossier' | 'comic';
export type StoryTreatment = 'bn' | 'sepia' | 'desvaido' | 'limpio';

export interface StorySlide {
  titulo: string;
  anio: string;
  texto: string;
  imagen?: string;
  alt?: string;
  tratamiento: StoryTreatment;
}

export interface ComicPanelItem {
  image: string;
  alt: string;
  caption?: string;
  bubbles: Array<{
    text: string;
    top: string;
    left?: string;
    right?: string;
    maxWidth?: string;
    tailX?: string;
    speaker?: string;
  }>;
}

export interface PublicStory {
  slug: string;
  title: string;
  eyebrow: string;
  era: string;
  year: number;
  summary: string;
  kind: StoryKind;
  caseCode?: string;
  cover: string | null;
  hasVisuals: boolean;
  visualCount: number;
  tratamiento: StoryTreatment;
  slides: StorySlide[];
  proseParagraphs: string[];
  proseQuote?: string;
  comicPanels: ComicPanelItem[];
  comicSeries?: string;
  comicEpisodeCode?: string;
  expedienteEntry?: CollectionEntry<'expedientes'>;
  relatedCharacters: string[];
  relatedNovel?: string;
  preguntaAbierta: string;
  trackAsExpediente: boolean;
}

export const DEFAULT_OPEN_QUESTIONS: Record<string, string> = {
  'la-tormenta-perfecta':
    '¿Quién movió realmente los hilos para sentar en el mismo sótano al régimen, al hachís del Rif y a los veteranos de la OAS?',
  'el-pacto':
    '¿Por qué aceptó Mario Salazar responder personalmente de unos hombres a los que no conocía? ¿Qué pactó fuera del acta?',
  'la-ciudad-de-la-libertad':
    '¿Quién es realmente El Rubio y hasta qué punto trabajaba para Salazar o levantaba su propio terreno en Torremolinos?',
  'la-costa-nostra':
    '¿Llegaron los italianos a la Costa del Sol para repartirse el territorio con Salazar o para desplazarlo?',
  'la-transicion':
    '¿Qué respaldo institucional permitió que el pacto de 1962 sobreviviera intacto al cambio de régimen?',
  'jet-set':
    'Mientras las revistas miraban hacia Puerto Banús, ¿quién controlaba el flujo real detrás de las sociedades pantalla de los ochenta?',
  perestroika:
    'Cuando las mafias del Este rompieron las viejas reglas en los noventa, ¿a qué actor externo recurrió Salazar para sobrevivir?',
  'la-gran-fenicia':
    '¿Quién es el misterioso «Señor X» que medió el pacto de 2009 cuando la costa ardía?',
  'diario-reglas-01':
    '¿Quién puso precio a la cabeza del Detective aquel verano en Marbella?',
  'dossier-fenicia':
    '¿Qué busca realmente Ray Salazar al regresar a la Costa del Sol tras veinte años en Nueva York?',
  'las-reglas-de-la-noche':
    '¿Quién se esconde detrás de Moriarty en las partidas de ajedrez online y por qué parece anticipar cada paso del Detective?',
  'la-sota-de-corazones':
    '¿Qué historia oculta une a La Sota de Corazones con el pasado de la Costa del Sol?',
  'la-pequena-fenicia':
    '¿Qué sabe la agente Natalia Clemente sobre el regreso de Ray Salazar que ni siquiera él sospecha?',
};

export function publicAssetExists(url?: string | null): boolean {
  if (!url || /^https?:\/\//i.test(url)) return false;
  return existsSync(path.join(process.cwd(), 'public', url.replace(/^\//, '')));
}

export function openQuestionFor(slug: string, custom?: string): string {
  return custom?.trim() || DEFAULT_OPEN_QUESTIONS[slug] || '¿Qué pieza crees que falta en esta parte del archivo?';
}

/**
 * Construye el catálogo unificado de historias públicas derivadas:
 *   - Las 8 Crónicas de la Costa (1960–2009)
 *   - Diarios y dossiers públicos del presente
 *   - Cómics canónicos públicos (cuando existan en `src/content/comics/`)
 */
export async function getPublicStories(): Promise<PublicStory[]> {
  const [allExpedientes, allSecuencias, allComics] = await Promise.all([
    getCollection('expedientes'),
    getCollection('secuencias'),
    getCollection('comics'),
  ]);

  const publicExpedientes = allExpedientes.filter(e => e.data.visibilidad === 'publico');
  const secuenciasById = new Map(allSecuencias.map(s => [s.id, s]));
  const pactoReader = showreaderBooks.find(b => b.bookId === 'el-pacto');
  const pactoScene = pactoReader?.blocks[0]?.scenes[0];

  const stories: PublicStory[] = [];

  for (const exp of publicExpedientes) {
    const seq = exp.data.secuencia ? secuenciasById.get(exp.data.secuencia) : undefined;
    const isPacto = exp.id === 'el-pacto';

    if (isPacto) {
      const cover = publicAssetExists(exp.data.cover) ? exp.data.cover ?? null : null;
      stories.push({
        slug: exp.id,
        title: exp.data.title,
        eyebrow: exp.data.eyebrow ?? 'Crónica fundacional · 1962',
        era: exp.data.decade ?? 'Diciembre de 1962',
        year: exp.data.year ?? 1962,
        summary: exp.data.summary,
        kind: 'cronica',
        caseCode: exp.data.caseCode,
        cover,
        hasVisuals: Boolean(cover),
        visualCount: cover ? 1 : 0,
        tratamiento: 'bn',
        slides: [],
        proseParagraphs: pactoScene?.content ?? [],
        proseQuote: pactoScene?.quote,
        comicPanels: [],
        expedienteEntry: exp,
        relatedCharacters: exp.data.relatedFichas,
        relatedNovel: exp.data.relatedFiltracion,
        preguntaAbierta: openQuestionFor(exp.id, exp.data.preguntaAbierta),
        trackAsExpediente: true,
      });
      continue;
    }

    if (seq && seq.data.visibilidad === 'publico') {
      const slides: StorySlide[] = seq.data.slides.map(sl => {
        const hasImg = publicAssetExists(sl.imagen);
        return {
          titulo: sl.titulo,
          anio: sl.anio,
          texto: sl.texto,
          imagen: hasImg ? sl.imagen : undefined,
          alt: sl.alt ?? sl.titulo,
          tratamiento: (sl.tratamiento ?? seq.data.tratamiento ?? 'desvaido') as StoryTreatment,
        };
      });
      const visualSlides = slides.filter(sl => Boolean(sl.imagen));
      const cover =
        visualSlides[0]?.imagen ??
        (publicAssetExists(exp.data.cover) ? (exp.data.cover ?? null) : null);

      stories.push({
        slug: exp.id,
        title: exp.data.title,
        eyebrow: seq.data.eyebrow,
        era: exp.data.decade ?? seq.data.era,
        year: exp.data.year ?? 1960,
        summary: exp.data.summary,
        kind: 'cronica',
        caseCode: exp.data.caseCode,
        cover,
        hasVisuals: visualSlides.length > 0,
        visualCount: visualSlides.length,
        tratamiento: (seq.data.tratamiento ?? 'desvaido') as StoryTreatment,
        slides,
        proseParagraphs: [],
        comicPanels: [],
        expedienteEntry: exp,
        relatedCharacters: exp.data.relatedFichas,
        relatedNovel: exp.data.relatedFiltracion,
        preguntaAbierta: openQuestionFor(exp.id, exp.data.preguntaAbierta),
        trackAsExpediente: true,
      });
      continue;
    }

    // Diario o dossier del presente
    const cover = publicAssetExists(exp.data.cover) ? (exp.data.cover ?? null) : null;
    stories.push({
      slug: exp.id,
      title: exp.data.title,
      eyebrow: exp.data.eyebrow ?? (exp.data.format === 'diario' ? 'Diario del Detective' : 'Dossier'),
      era: exp.data.decade ?? String(exp.data.year ?? 'Presente'),
      year: exp.data.year ?? 2021,
      summary: exp.data.summary,
      kind: exp.data.format === 'diario' ? 'diario' : 'dossier',
      caseCode: exp.data.caseCode,
      cover,
      hasVisuals: Boolean(cover),
      visualCount: cover ? 1 : 0,
      tratamiento: 'limpio',
      slides: [],
      proseParagraphs: [],
      comicPanels: [],
      expedienteEntry: exp,
      relatedCharacters: exp.data.relatedFichas,
      relatedNovel: exp.data.relatedFiltracion,
      preguntaAbierta: openQuestionFor(exp.id, exp.data.preguntaAbierta),
      trackAsExpediente: true,
    });
  }

  // Futuros cómics canónicos (solo los marcados como `publico`)
  for (const comic of allComics.filter(c => c.data.visibilidad === 'publico')) {
    const cover =
      (publicAssetExists(comic.data.cover) ? comic.data.cover : undefined) ??
      comic.data.panels.find(p => publicAssetExists(p.image))?.image ??
      null;

    stories.push({
      slug: comic.id,
      title: comic.data.title,
      eyebrow: `${comic.data.series} · ${comic.data.episodeCode}`,
      era: comic.data.episodeCode,
      year: 2026,
      summary: comic.data.logline,
      kind: 'comic',
      caseCode: comic.data.episodeCode,
      cover,
      hasVisuals: comic.data.panels.some(p => publicAssetExists(p.image)),
      visualCount: comic.data.panels.filter(p => publicAssetExists(p.image)).length,
      tratamiento: 'limpio',
      slides: [],
      proseParagraphs: [],
      comicPanels: comic.data.panels,
      comicSeries: comic.data.series,
      comicEpisodeCode: comic.data.episodeCode,
      relatedCharacters: comic.data.relatedCharacters,
      relatedNovel: comic.data.relatedNovel,
      preguntaAbierta: openQuestionFor(comic.id, comic.data.preguntaAbierta),
      trackAsExpediente: false,
    });
  }

  stories.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title, 'es'));
  return stories;
}
