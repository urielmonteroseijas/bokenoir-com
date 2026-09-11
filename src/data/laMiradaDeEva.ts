/**
 * "La mirada de Eva" — programa de Eva Hernández.
 * Hub: /filtraciones/la-mirada-de-eva
 *
 * Aquí viven los datos que NO son colección de contenido: la ficha del
 * programa, sus secciones y los episodios de la sección Boke Noir (que
 * son pocos y fijos). Las reseñas salen de `novels.presentacion` y las
 * noticias de la colección `noticias`.
 */

export const EVA_FOLDER = '/Eva%20Hern%C3%A1ndez/La%20Mirada%20de%20Eva';

export const programa = {
  title: 'La mirada de Eva',
  slug: 'la-mirada-de-eva',
  base: '/filtraciones/la-mirada-de-eva',
  presenta: 'Eva Hernández',
  fichaSlug: 'eva-hernandez',
  avatar: '/images/characters/eva-programa.jpg',
  tagline: 'Hay historias que merecen una segunda mirada.',
  descripcion:
    'Un programa corto y sin plató. Eva Hernández te enseña el archivo de Boke Noir, se sienta con cada novela antes de que la compres y da las noticias que la Costa del Sol preferiría no oír. Todo es ficción, y lo dice ella.',
  ficha: {
    formato: 'Vídeos cortos',
    periodicidad: 'Semanal',
    desde: '2026',
    segmento: 'Material sin verificar',
  },
} as const;

export type SeccionSlug = 'boke-noir' | 'resenas' | 'noticias' | 'entrevistas';

export interface Seccion {
  slug: SeccionSlug;
  code: string;
  title: string;
  blurb: string;
  status: 'activa' | 'pronto';
}

export const secciones: readonly Seccion[] = [
  {
    slug: 'boke-noir',
    code: 'BN',
    title: 'Boke Noir',
    blurb: 'Su labor de anfitriona: bienvenida al archivo y guía para moverse por él.',
    status: 'activa',
  },
  {
    slug: 'resenas',
    code: 'RS',
    title: 'Reseñas',
    blurb: 'Un libro, un sofá y unos minutos. Léelo antes de comprarlo.',
    status: 'activa',
  },
  {
    slug: 'noticias',
    code: 'NT',
    title: 'Noticias',
    blurb: 'Crónicas de la Costa del Sol que nadie confirma, y novedades del archivo que sí.',
    status: 'activa',
  },
  {
    slug: 'entrevistas',
    code: 'EN',
    title: 'Entrevistas',
    blurb: 'Dos personas en pantalla. Cuando la técnica lo permita.',
    status: 'pronto',
  },
] as const;

export interface EpisodioBokeNoir {
  code: string;
  title: string;
  description: string;
  video?: string;
  poster?: string;
  status: 'disponible' | 'proximamente';
}

export const episodiosBokeNoir: readonly EpisodioBokeNoir[] = [
  {
    code: 'BN-01',
    title: 'Acabas de entrar en Boke Noir',
    description: 'Una bienvenida al universo y a las historias que esconde el archivo.',
    video: `${EVA_FOLDER}/eva-presentacion.mp4`,
    poster: '/images/characters/eva-presenter.png',
    status: 'disponible',
  },
  {
    code: 'BN-02',
    title: 'Toda historia deja un expediente',
    description: 'Años, acontecimientos y documentos: cómo seguir el rastro.',
    status: 'proximamente',
  },
  {
    code: 'BN-03',
    title: 'Esto es lo que se ha filtrado',
    description: 'Novelas, emisiones y otras formas de entrar en la historia.',
    status: 'proximamente',
  },
  {
    code: 'BN-04',
    title: 'Conviene saber con quién estás tratando',
    description: 'Las personas del archivo y las conexiones que las unen.',
    status: 'proximamente',
  },
  {
    code: 'BN-05',
    title: 'Por dónde empezar',
    description: 'Las reglas de la noche: la primera puerta al universo Boke Noir.',
    status: 'proximamente',
  },
] as const;

/** Cabecera / sintonía del programa (vídeo suelto de la carpeta; a validar). */
export const cabeceraPrograma = {
  code: 'BN-00',
  title: 'Cabecera del programa',
  video: `${EVA_FOLDER}/boke-noir-tv.mp4`,
  poster: '/images/characters/eva-programa.jpg',
};
