import { existsSync } from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';
import { showreaderBooks, type BookShowReader, type Scene } from '../data/showreaderData';

export type StoryKind = 'cronica' | 'relato' | 'biografia' | 'diario' | 'dossier' | 'comic';
export type StorySeriesId = 'detective' | 'abigail' | 'salazar';
export type StoryTreatment = 'bn' | 'sepia' | 'desvaido' | 'limpio';

export const STORY_KIND_LABELS: Record<StoryKind, string> = {
  cronica: 'Crónica',
  relato: 'Relato',
  biografia: 'Biografía',
  diario: 'Diario',
  dossier: 'Dossier',
  comic: 'Cómic',
};

export interface BoqueronIntro {
  hook: string;
  duration?: string;
  video?: string;
  audio?: string;
}

export interface UpcomingSeriesEpisode {
  code: string;
  kindLabel: string;
  title: string;
  era: string;
  summary: string;
  boqueronHook: string;
}

export interface StorySeriesMeta {
  id: StorySeriesId;
  number: string;
  tabLabel: string;
  title: string;
  kicker: string;
  subtitle: string;
  description: string;
  portrait: string;
  portraitPosition?: string;
  boqueronHook: string;
  relatedNovelSlug: string;
  relatedNovelTitle: string;
  characterSlug: string;
  characterLabel: string;
  upcomingEpisode?: UpcomingSeriesEpisode;
}

export const STORY_SERIES: readonly StorySeriesMeta[] = [
  {
    id: 'detective',
    number: '01',
    tabLabel: 'El Detective',
    title: 'El Detective',
    kicker: 'Serie 01 · Cuaderno de reglas y casos sin nombre',
    subtitle: 'Sargento retirado de la UOE, agencia en Marbella y una lista de reglas que siempre salta por los aires.',
    description:
      'Ron Havana Club 7 en la calle, infusiones en casa y el alias Capablanca en el tablero. Esta cabecera reúne su cuaderno personal, sus relatos cortos y el próximo cómic en un escenario donde el crimen organizado goza de impunidad pactada.',
    portrait: '/images/characters/detective-despacho.jpg',
    portraitPosition: 'center center',
    boqueronHook:
      'Antes de cada historia salgo yo menos de medio minuto a ponerte en situación. El Detective tiene una libreta llena de normas para seguir vivo en Marbella... y la costumbre de incumplirlas en cuanto sube la tarifa.',
    relatedNovelSlug: 'las-reglas-de-la-noche',
    relatedNovelTitle: 'Las Reglas de la Noche',
    characterSlug: 'el-detective',
    characterLabel: 'Ficha de El Detective',
    upcomingEpisode: {
      code: 'CÓMIC · DET-01',
      kindLabel: 'Cómic · En preparación',
      title: 'Impunidad diplomática',
      era: 'Costa del Sol · Años 60',
      summary:
        'El problema de investigar un crimen en plena dictadura cuando el propio régimen ha pactado en secreto que las organizaciones criminales extranjeras gocen de total impunidad.',
      boqueronHook:
        'Imagínate hacer de sabueso cuando los pistoleros llevan salvoconducto sellado en el sótano del Gobierno Civil.',
    },
  },
  {
    id: 'abigail',
    number: '02',
    tabLabel: 'Abigaíl Pérez, Detective & Hacker',
    title: 'Abigaíl Pérez, Detective & Hacker',
    kicker: 'Serie 02 · Intrusión digital y trabajo de calle',
    subtitle: 'Veintisiete años, ex de Alhaurín de la Torre, secretaria de día y cirujana de servidores de madrugada.',
    description:
      'Entró en la agencia como secretaria y acabó de socia del Detective (a quien sigue llamando «jefe» mientras le gana al ajedrez). Cuando las sociedades pantalla y los yates de Puerto Banús no dejan rastro en papel, Abigaíl entra por la consola.',
    portrait: '/images/characters/abigail-perez.jpg',
    portraitPosition: 'center 18%',
    boqueronHook:
      'El jefe pone el deportivo rojo, pero quien abre las cajas fuertes que no tienen cerradura es Abigaíl. Medio minuto de intro y nos bajamos con ella al pantalán a las cuatro de la mañana.',
    relatedNovelSlug: 'la-sota-de-corazones',
    relatedNovelTitle: 'La Sota de Corazones',
    characterSlug: 'abigail-perez',
    characterLabel: 'Ficha de Abigaíl Pérez',
    upcomingEpisode: {
      code: 'CÓMIC · ABI-02',
      kindLabel: 'Cómic · En preparación',
      title: 'Cuentas opacas en El Paraíso',
      era: 'Marbella · Novela gráfica',
      summary:
        'Doce fortunas blindadas en la urbanización más vigilada de la costa y una ventana de ciento ochenta segundos para clonar un servidor aislado antes de que salte la alarma privada.',
      boqueronHook:
        'En El Paraíso todas las cámaras apuntan hacia fuera; a Abigaíl le interesa bastante más lo que esconden dentro.',
    },
  },
  {
    id: 'salazar',
    number: '03',
    tabLabel: 'La Dinastía Salazar',
    title: 'La Dinastía Salazar',
    kicker: 'Serie 03 · El origen y La Pequeña Fenicia',
    subtitle: 'De la rebotica de 1941 y el sótano de 1962 al regreso de Ray Salazar vigilado por Natalia Clemente.',
    description:
      'La columna genealógica del dinero viejo en la Costa del Sol: cómo Mario Salazar levantó un imperio empezando por revender fórmulas magistrales en la posguerra, cómo selló el pacto de 1962 y qué ocurre cuando su nieto Ray vuelve de Nueva York.',
    portrait: '/images/characters/mario-salazar.jpg',
    portraitPosition: 'center 22%',
    boqueronHook:
      'Aquí tienes las tres llaves de La Pequeña Fenicia: el aprendiz que robaba fórmulas maestras en una botica de Málaga, la noche en que se repartieron la costa en 1962 y el dossier policial que espera a su nieto.',
    relatedNovelSlug: 'la-pequena-fenicia',
    relatedNovelTitle: 'La Pequeña Fenicia',
    characterSlug: 'mario-salazar',
    characterLabel: 'Ficha de Mario Salazar',
  },
] as const;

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
  order: number;
  summary: string;
  kind: StoryKind;
  kindLabel: string;
  storySeries?: StorySeriesId;
  excludeFromChronology?: boolean;
  novelOrigin?: string;
  arc?: string;
  boqueronIntro?: BoqueronIntro;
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
  'mario-salazar':
    '¿Qué favor previo unía a Mario Salazar con la casa del teniente coronel Valcárcel antes de la reunión de 1962?',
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
  'abigail-puerto-fantasma':
    '¿Para quién movía realmente las carteras frías la gestora suiza que operaba a bordo del Astarté II?',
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
 *   - Series de personajes (/historias): El Detective, Abigaíl Pérez y La Dinastía Salazar
 *   - Crónicas históricas de la Costa por décadas (/cronologia)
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
      const kind: StoryKind = exp.data.storyKind ?? 'relato';
      stories.push({
        slug: exp.id,
        title: exp.data.title,
        eyebrow: exp.data.eyebrow ?? 'Relato · Escena 1 de La Pequeña Fenicia',
        era: exp.data.decade ?? 'Diciembre de 1962',
        year: exp.data.year ?? 1962,
        order: exp.data.order,
        summary: exp.data.summary,
        kind,
        kindLabel: STORY_KIND_LABELS[kind],
        storySeries: exp.data.storySeries,
        excludeFromChronology: exp.data.excludeFromChronology,
        novelOrigin: exp.data.novelOrigin ?? 'Primera escena de La Pequeña Fenicia (novela en desarrollo)',
        arc: exp.data.arc,
        boqueronIntro: exp.data.boqueronIntro,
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
      const kind: StoryKind = exp.data.storyKind ?? 'cronica';

      stories.push({
        slug: exp.id,
        title: exp.data.title,
        eyebrow: seq.data.eyebrow,
        era: exp.data.decade ?? seq.data.era,
        year: exp.data.year ?? 1960,
        order: exp.data.order,
        summary: exp.data.summary,
        kind,
        kindLabel: STORY_KIND_LABELS[kind],
        storySeries: exp.data.storySeries,
        excludeFromChronology: exp.data.excludeFromChronology,
        novelOrigin: exp.data.novelOrigin,
        arc: exp.data.arc,
        boqueronIntro: exp.data.boqueronIntro,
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

    // Biografía, relato, diario o dossier
    const cover = publicAssetExists(exp.data.cover) ? (exp.data.cover ?? null) : null;
    const kind: StoryKind = exp.data.storyKind ?? (exp.data.format === 'diario' ? 'diario' : 'dossier');
    stories.push({
      slug: exp.id,
      title: exp.data.title,
      eyebrow: exp.data.eyebrow ?? STORY_KIND_LABELS[kind],
      era: exp.data.decade ?? String(exp.data.year ?? 'Presente'),
      year: exp.data.year ?? 2021,
      order: exp.data.order,
      summary: exp.data.summary,
      kind,
      kindLabel: STORY_KIND_LABELS[kind],
      storySeries: exp.data.storySeries,
      excludeFromChronology: exp.data.excludeFromChronology,
      novelOrigin: exp.data.novelOrigin,
      arc: exp.data.arc,
      boqueronIntro: exp.data.boqueronIntro,
      caseCode: exp.data.caseCode,
      cover,
      hasVisuals: Boolean(cover),
      visualCount: cover ? 1 : 0,
      tratamiento: kind === 'biografia' ? 'bn' : 'limpio',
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
      order: comic.data.order,
      summary: comic.data.logline,
      kind: 'comic',
      kindLabel: STORY_KIND_LABELS.comic,
      storySeries: comic.data.storySeries ?? 'abigail',
      boqueronIntro: comic.data.boqueronIntro,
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

  stories.sort((a, b) => a.year - b.year || a.order - b.order || a.title.localeCompare(b.title, 'es'));
  return stories;
}

function escapeReaderHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function markdownToReaderParagraphs(raw: string): string[] {
  return raw
    .split(/\r?\n\s*\r?\n/)
    .map(chunk =>
      chunk
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/^\s*#{1,6}\s+/gm, '')
        .replace(/^\s*>\s?/gm, '')
        .replace(/^\s*[-*_]{3,}\s*$/gm, '')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter(Boolean)
    .map(escapeReaderHtml);
}

/**
 * Convierte cualquier historia textual o crónica 35mm en un libro compatible con ShowReader.
 * Los cómics usan su propio ComicReader y devuelven null.
 */
export function buildShowReaderBookForStory(story: PublicStory): BookShowReader | null {
  if (story.kind === 'comic') return null;

  if (story.slug === 'el-pacto') {
    return showreaderBooks.find(b => b.bookId === 'el-pacto') ?? null;
  }

  const cover = story.cover ?? '/images/hero/costa-noir-hero.png';

  if (story.slides.length > 0) {
    const scenes: Scene[] = story.slides.map((slide, idx) => {
      const paragraphs = slide.texto
        .split(/\r?\n\s*\r?\n/)
        .map(p => p.trim())
        .filter(Boolean)
        .map(escapeReaderHtml);

      return {
        id: `${story.slug}-${idx + 1}`,
        title: slide.titulo,
        eyebrow: story.eyebrow,
        location: slide.anio,
        summary: '',
        quote: '',
        illustration: slide.imagen,
        content: paragraphs.length > 0 ? paragraphs : [escapeReaderHtml(slide.texto)],
      };
    });

    return {
      bookId: story.slug,
      kind: 'episode',
      title: story.title,
      cover,
      description: story.summary,
      provenance: 'Crónica del archivo de Boke Noir · 1959–2009.',
      blocks: [
        {
          id: story.slug,
          title: story.title,
          subtitle: `${story.era} · ${story.eyebrow}`,
          eyebrow: story.eyebrow,
          cover,
          scenesCountLabel: `${scenes.length} ${scenes.length === 1 ? 'escena' : 'escenas'}`,
          scenes,
        },
      ],
    };
  }

  const rawBody = story.expedienteEntry?.body ?? '';
  const paragraphs =
    story.proseParagraphs.length > 0
      ? story.proseParagraphs.map(escapeReaderHtml)
      : markdownToReaderParagraphs(rawBody);

  if (paragraphs.length === 0) return null;

  return {
    bookId: story.slug,
    kind: 'episode',
    title: story.title,
    cover,
    description: story.summary,
    provenance:
      story.novelOrigin ??
      (story.kind === 'biografia'
        ? 'Biografía ampliada · Archivo histórico de Boke Noir.'
        : story.kind === 'diario'
          ? 'Cuaderno del Detective · Universo Boke Noir.'
          : 'Archivo abierto · Universo Boke Noir.'),
    blocks: [
      {
        id: story.slug,
        title: story.title,
        subtitle: story.era,
        eyebrow: story.eyebrow,
        cover,
        scenesCountLabel: '1 lectura · TEXTO',
        scenes: [
          {
            id: `${story.slug}-01`,
            title: story.title,
            eyebrow: story.eyebrow,
            location: story.era,
            summary: story.summary,
            quote: story.proseQuote ?? '',
            illustration: story.cover ?? undefined,
            content: paragraphs,
          },
        ],
      },
    ],
  };
}
