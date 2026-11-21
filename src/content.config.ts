import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Convención: directorios y nombres de colección en inglés;
 * URLs públicas en español (las define src/pages/).
 *
 *   characters  → /fichas        (perfiles públicos y fichas narrativas)
 *   novels      → /filtraciones  (las novelas como documentos filtrados)
 *   expedientes → /expedientes   (archivo interno: diario del Detective + dossiers)
 *   orbitales   → /<slug>        (canales públicos de personaje: Contramarea, Abigaíl)
 */
const characters = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/characters' }),
  schema: z.object({
    name: z.string(),
    eyebrow: z.string(),
    tag: z.string(),
    portrait: z.string().nullable(),
    portraitMode: z.enum(['image', 'silhouette']),
    portraitPosition: z.string().optional(),
    povImage: z.string().optional(),
    novels: z.array(z.string()),
    chips: z.array(z.string()),
    voice: z.object({
      quote: z.string(),
      work: z.string(),
      chapter: z.string().optional(),
    }),
    orbital: z.string().url().nullable(),
    orbitalLabel: z.string().optional(),
    instagram: z.string().url().nullable().optional(),
    youtube: z.string().url().nullable().optional(),
    order: z.number(),
    spoilerNote: z.string().optional(),

    // --- Registro de ficha de seguimiento (estilo CNI) — aditivo, opcional ---
    alias: z.string().optional(),
    estado: z
      .enum(['activo', 'fallecido', 'en-busqueda', 'ilocalizable', 'desconocido'])
      .optional(),
    clasificacion: z.string().optional(),
    ultimaPosicion: z.string().optional(),
    fiabilidad: z.string().optional(),
    /** Ruta interna al canal propio del personaje (diario, periódico, serie) */
    canal: z.string().optional(),
    /** Texto del CTA al canal (e.g. "Entra en Contramarea") */
    canalLabel: z.string().optional(),
    /** Época del personaje para separar archivo histórico y presente en /personajes */
    era: z.enum(['presente', 'historico']).default('presente'),
    /** Slug de la biografía ampliada en /historias/[slug] */
    bioStorySlug: z.string().optional(),
    /** Perfil público editorial; opcional para dejar que cada personaje madure a su ritmo. */
    profile: z.object({
      theme: z.enum(['paper', 'night', 'sunlit', 'archive']).default('paper'),
      portrait: z.string().optional(),
      role: z.string(),
      introduction: z.string(),
      links: z.array(z.object({
        label: z.string(),
        href: z.string().startsWith('/'),
        kind: z.enum(['primary', 'secondary']).optional(),
      })),
      pinnedNote: z.object({
        label: z.string(),
        title: z.string(),
        remate: z.string().optional(),
        text: z.string(),
        image: z.string().optional(),
        imageAlt: z.string().optional(),
        href: z.string().startsWith('/').optional(),
        actionLabel: z.string().optional(),
      }),
      storyEntry: z.object({
        label: z.string(),
        title: z.string(),
        introduction: z.string(),
        excerpt: z.string(),
      }).optional(),
      connections: z.array(z.object({
        label: z.string(),
        title: z.string(),
        description: z.string(),
        href: z.string().startsWith('/'),
        linkLabel: z.string(),
      })),
    }).optional(),
  }),
});

/**
 * Las novelas de la saga Boke Noir, presentadas como FILTRACIONES.
 */
const novels = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/novels' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    year: z.number(),
    status: z.enum(['publicada', 'proximamente']),
    tagline: z.string(),
    cover: z.string(),
    /** URL externa de Amazon. Solo en el colofón "fuera de ficción". */
    amazonUrl: z.string().url().nullable(),
    youtubeTeaser: z.string().url().nullable().optional(),
    protagonists: z.array(z.string()),
    order: z.number(),
    spoilerNote: z.string().optional(),
    caseCode: z.string().optional(),
    clasificacion: z.string().optional(),

    /**
     * Presentación de la novela por Eva Hernández (programa "La mirada
     * de Eva"). Plantilla: /filtraciones/la-mirada-de-eva/<slug>.
     * Si falta, la plantilla muestra el estado "en preparación".
     */
    presentacion: z
      .object({
        /** Ruta al vídeo (public/), URL-encoded si lleva espacios/acentos */
        video: z.string(),
        poster: z.string().optional(),
        /** Código de emisión, e.g. "LM-03" */
        code: z.string().optional(),
        duracion: z.string().optional(),
        /** Frase de Eva que resume la presentación (spoiler-safe) */
        resumen: z.string().optional(),
      })
      .optional(),

    /** Datos editoriales del libro físico/digital (fuera de ficción). */
    ficha: z
      .object({
        editorial: z.string().optional(),
        paginas: z.number().optional(),
        idioma: z.string().optional(),
        isbn: z.string().optional(),
        formatos: z.array(z.string()).default([]),
        fechaPublicacion: z.string().optional(),
      })
      .optional(),

    /** Otras tiendas además de Amazon (todas fuera de ficción). */
    tiendas: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    /** Pregunta abierta opcional para el Tablón de Hipótesis al pie de la novela. */
    preguntaAbierta: z.string().optional(),
  }),
});

/**
 * EXPEDIENTES — archivo interno/confidencial, en dos formatos:
 *   `diario`  — el diario del Detective (Las Reglas + La Sota, 1ª persona).
 *   `dossier` — material condensado y frío (La Pequeña Fenicia y resúmenes).
 * Una misma filtración puede tener varios formatos.
 */
const expedientes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/expedientes' }),
  schema: z.object({
    title: z.string(),
    caseCode: z.string(),
    format: z.enum(['diario', 'dossier']),
    status: z.enum(['abierto', 'en-curso', 'cerrado']),
    clasificacion: z.string(),
    summary: z.string(),
    eyebrow: z.string().optional(),
    cover: z.string().nullable().optional(),
    relatedFiltracion: z.string().optional(),
    relatedFichas: z.array(z.string()).default([]),
    order: z.number(),
    year: z.number().optional(),
    decade: z.string().optional(),
    youtube: z.string().url().nullable().optional(),

    /**
     * Visibilidad en la cronología (columna vertebral por décadas):
     *   publico     — se lista y tiene página.
     *   clasificado — se lista tachado con sello y nivel de acceso; SIN página.
     *                 El lector ve que el archivo es mayor de lo que puede leer.
     *   oculto      — no aparece en ningún sitio (borrador o spoiler).
     */
    visibilidad: z.enum(['publico', 'clasificado', 'oculto']).default('publico'),
    /**
     * Nivel mínimo para leer el contenido. Un clasificado con nivelMinimo
     * 'complice' se muestra tachado a visitantes e iniciados y se abre en
     * el panel para cómplices y cronistas (entregado desde servidor).
     */
    nivelMinimo: z.enum(['visitante', 'iniciado', 'complice', 'cronista']).default('visitante'),
    /** Secuencia gráfica asociada (slug de la colección `secuencias`) */
    secuencia: z.string().optional(),
    /** Tipología editorial visible en /historias y /cronologia */
    storyKind: z.enum(['cronica', 'relato', 'biografia', 'diario', 'dossier']).optional(),
    /** Cabecera o serie de personaje en /historias */
    storySeries: z.enum(['detective', 'abigail', 'salazar']).optional(),
    /** Excluye un relato de serie de la línea temporal histórica de /cronologia */
    excludeFromChronology: z.boolean().default(false),
    /** Nota breve de procedencia respecto a las novelas (p. ej. "Primera escena de La Pequeña Fenicia") */
    novelOrigin: z.string().optional(),
    /** Arco editorial al que pertenece (p. ej. "origen-1962", "anos-60") */
    arc: z.string().optional(),
    /** Introducción opcional en vídeo/audio (<30 s) narrada por el Boquerón */
    boqueronIntro: z
      .object({
        hook: z.string(),
        duration: z.string().optional(),
        video: z.string().optional(),
        audio: z.string().optional(),
      })
      .optional(),
    /** Pregunta abierta opcional para el Tablón de Hipótesis al pie de la historia. */
    preguntaAbierta: z.string().optional(),
  }),
});

/**
 * SECUENCIAS — historias en imágenes: cinco a ocho diapositivas de imagen (o
 * vídeo) más cuatro líneas. Formato "slide-secuencia": se abren en un visor
 * emergente desde el álbum, los expedientes y, más adelante, el Reader.
 * Cada diapositiva lleva la descripción de la imagen para generarla.
 */
const secuencias = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/secuencias' }),
  schema: z.object({
    title: z.string(),
    eyebrow: z.string(),
    era: z.string(),
    intro: z.string(),
    /** Expediente que la sostiene */
    expediente: z.string().optional(),
    visibilidad: z.enum(['publico', 'clasificado', 'oculto']).default('publico'),
    nivelMinimo: z.enum(['visitante', 'iniciado', 'complice', 'cronista']).default('visitante'),
    /** Tratamiento de época aplicado por CSS al visor: bn | sepia | desvaido | limpio */
    tratamiento: z.enum(['bn', 'sepia', 'desvaido', 'limpio']).default('bn'),
    slides: z.array(
      z.object({
        titulo: z.string(),
        anio: z.string(),
        texto: z.string(),
        /** Ruta en /public. Si el archivo no existe, el visor muestra la descripción como pendiente. */
        imagen: z.string().optional(),
        video: z.string().optional(),
        alt: z.string().optional(),
        /** Descripción de la imagen para generarla (Magnific / Mystic). */
        descripcion: z.string(),
        /** Tratamiento propio de esta diapositiva (si no, el de la secuencia). */
        tratamiento: z.enum(['bn', 'sepia', 'desvaido', 'limpio']).optional(),
        ref: z.object({ label: z.string(), href: z.string() }).optional(),
      }),
    ),
  }),
});

/**
 * ORBITALES — canales públicos de personaje (rutas internas por ahora,
 * graduables a subdominio). `medio` = periódico/podcast (Contramarea);
 * `serie` = webserie en viñetas (Abigaíl Pérez, Detective & Hacker).
 */
const orbitales = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/orbitales' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['medio', 'serie']),
    eyebrow: z.string(),
    tagline: z.string(),
    status: z.enum(['en-curso', 'en-preparacion', 'cerrado']),
    /** Handle social simulado, e.g. "@contramarea" */
    handle: z.string().optional(),
    /** Slug de la ficha del personaje detrás del orbital */
    fichaSlug: z.string().optional(),
    /** Etiqueta de formato visual (e.g. "Cómic noir") */
    formato: z.string().optional(),
    /** Entregas / episodios */
    entregas: z
      .array(
        z.object({
          code: z.string(),
          title: z.string(),
          teaser: z.string(),
          status: z.string().optional(),
        }),
      )
      .default([]),
    /** Kit de RRSS simulado */
    posts: z
      .array(z.object({ text: z.string(), meta: z.string().optional() }))
      .default([]),
    /** Rutas de imágenes de avance (viñetas de la serie) */
    galeria: z.array(z.string()).default([]),
    order: z.number(),
  }),
});

/**
 * NOTICIAS — boletín del programa "La mirada de Eva" (/filtraciones/la-mirada-de-eva/noticias).
 *   `cronica`  — noticia de FICCIÓN del universo, con sello "Material sin verificar"
 *                y una novela/expediente/ficha como fuente. Es la pieza que sale a
 *                YouTube/Instagram; el `lead` es el texto que Eva lee en cámara.
 *   `novedad`  — noticia REAL del proyecto (lanzamientos, Reader, secciones nuevas).
 * Regla: toda crónica lleva al menos un ancla de ficción (nombre, empresa, lugar
 * del universo) en el propio texto, no solo en la fuente.
 */
const noticias = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/noticias' }),
  schema: z.object({
    title: z.string(),
    tipo: z.enum(['cronica', 'novedad']),
    fecha: z.coerce.date(),
    /** Texto en antena: lo que Eva dice. Spoiler-safe. */
    lead: z.string(),
    /** Nombre del segmento (sello). Por defecto el de las crónicas. */
    segmento: z.string().optional(),
    /** Contenido real de la web que sostiene la noticia */
    fuente: z.object({ label: z.string(), href: z.string() }),
    relacionado: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    video: z.string().optional(),
    /** Ancla de ficción declarada (para comprobar la regla) */
    ancla: z.string().optional(),
    /** Permite ocultar borradores o noticias vinculadas a series aún no publicadas */
    visibilidad: z.enum(['publico', 'oculto']).default('publico'),
  }),
});

/**
 * CÓMICS — episodios derivados en formato novela gráfica / cómic estilizado
 * (p. ej. casos de Abigaíl Pérez con su identidad canónica). Preparada para
 * recibir ficheros YAML en `src/content/comics/` en cuanto se cierre el banco
 * visual canónico.
 */
const comics = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/comics' }),
  schema: z.object({
    title: z.string(),
    series: z.string(),
    storySeries: z.enum(['detective', 'abigail', 'salazar']).optional(),
    episodeCode: z.string(),
    logline: z.string(),
    style: z.enum(['comic', 'foto']).default('comic'),
    visibilidad: z.enum(['publico', 'clasificado', 'oculto']).default('oculto'),
    nivelMinimo: z.enum(['visitante', 'iniciado', 'complice', 'cronista']).default('visitante'),
    cover: z.string().optional(),
    boqueronIntro: z
      .object({
        hook: z.string(),
        duration: z.string().optional(),
        video: z.string().optional(),
        audio: z.string().optional(),
      })
      .optional(),
    relatedCharacters: z.array(z.string()).default([]),
    relatedNovel: z.string().optional(),
    preguntaAbierta: z.string().optional(),
    order: z.number().default(1),
    panels: z.array(
      z.object({
        image: z.string(),
        alt: z.string(),
        caption: z.string().optional(),
        bubbles: z
          .array(
            z.object({
              text: z.string(),
              top: z.string(),
              left: z.string().optional(),
              right: z.string().optional(),
              maxWidth: z.string().optional(),
              tailX: z.string().optional(),
              speaker: z.string().optional(),
            }),
          )
          .default([]),
      }),
    ),
  }),
});

export const collections = { characters, novels, expedientes, orbitales, noticias, secuencias, comics };
