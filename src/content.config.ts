import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Convención: directorios y nombres de colección en inglés;
 * URLs públicas en español (las define src/pages/).
 *
 * Cada ficha es un .md en src/content/characters/<slug>.md
 *
 * Detective tiene tratamiento POV (silhouette + imagen apaisada para la
 * cabecera de la ficha individual). Los demás llevan retrato vertical.
 */
const characters = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/characters' }),
  schema: z.object({
    /** Nombre canónico (e.g. "El Detective", "Abigaíl Pérez") */
    name: z.string(),
    /** Etiqueta de eyebrow ("El elenco · Personaje 01") */
    eyebrow: z.string(),
    /** Tag italic de una línea */
    tag: z.string(),
    /** Ruta a /public/images/characters/<archivo>.jpg, o null si silueta */
    portrait: z.string().nullable(),
    /**
     * "image" para retrato normal (Abigaíl, Ray, Natalia)
     * "silhouette" para el Detective (rey de ajedrez SVG en grid + pieza POV apaisada en ficha individual)
     */
    portraitMode: z.enum(['image', 'silhouette']),
    /** object-position personalizado para el retrato (opcional) */
    portraitPosition: z.string().optional(),
    /** Para el Detective: imagen apaisada POV usada en la cabecera de la ficha individual */
    povImage: z.string().optional(),
    /** Slugs de las novelas en las que aparece (referenciados en /novelas/<slug>) */
    novels: z.array(z.string()),
    /** Datos clave (chips horizontales) */
    chips: z.array(z.string()),
    /** Cita canónica para la sección "Voz" */
    voice: z.object({
      quote: z.string(),
      work: z.string(),
      chapter: z.string().optional(),
    }),
    /** URL del orbital del personaje (e.g. https://abigail.bio) o null */
    orbital: z.string().url().nullable(),
    /** Texto del CTA "Saber más" */
    orbitalLabel: z.string().optional(),
    /** Posición en el orden de presentación del elenco */
    order: z.number(),
    /** Nota interna (no se publica en la web) — recordatorios canónicos */
    spoilerNote: z.string().optional(),
  }),
});

/**
 * Novelas de la saga Boke Noir.
 * Cada ficha es un .md en src/content/novels/<slug>.md
 */
const novels = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/novels' }),
  schema: z.object({
    title: z.string(),
    /** Subtítulo opcional (e.g. "El Pacto. La Traición. El Retorno." en LPF) */
    subtitle: z.string().optional(),
    year: z.number(),
    status: z.enum(['publicada', 'proximamente']),
    /** Frase gancho (blockquote ámbar de la ficha) */
    tagline: z.string(),
    /** Ruta a /public/images/covers/<archivo>.jpg */
    cover: z.string(),
    /** URL externa de Amazon. null mientras esté pendiente. */
    amazonUrl: z.string().url().nullable(),
    /** Slugs de los personajes protagonistas */
    protagonists: z.array(z.string()),
    /** Posición en el catálogo */
    order: z.number(),
    /** Nota interna sobre el estado de la sinopsis (no se publica) */
    spoilerNote: z.string().optional(),
  }),
});

export const collections = { characters, novels };
