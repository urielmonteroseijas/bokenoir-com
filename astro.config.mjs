// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://bokenoir.com',
  trailingSlash: 'never',
  // Sitio estático por defecto; las rutas de cuenta, administración, tablón de
  // hipótesis y contenido restringido declaran `prerender = false` en Vercel.
  output: 'static',
  adapter: vercel(),
  devToolbar: {
    enabled: false,
  },
  // Reorganización 2026-11: 4 pilares claros (/novelas, /historias, /cronologia,
  // /personajes) + /la-mirada-de-eva autónomo. Redirecciones explícitas desde
  // todas las rutas anteriores para no romper enlaces existentes ni indexados.
  redirects: {
    // Novelas (antes /filtraciones)
    '/filtraciones': '/novelas',
    '/filtraciones/las-reglas-de-la-noche': '/novelas/las-reglas-de-la-noche',
    '/filtraciones/la-sota-de-corazones': '/novelas/la-sota-de-corazones',
    '/filtraciones/la-pequena-fenicia': '/novelas/la-pequena-fenicia',
    '/filtraciones/las-reglas-de-la-noche/comic': '/novelas/las-reglas-de-la-noche',
    '/filtraciones/la-sota-de-corazones/comic': '/novelas/la-sota-de-corazones',
    '/filtraciones/la-pequena-fenicia/comic': '/novelas/la-pequena-fenicia',
    '/novelas/las-reglas-de-la-noche/comic': '/novelas/las-reglas-de-la-noche',
    '/novelas/la-sota-de-corazones/comic': '/novelas/la-sota-de-corazones',
    '/novelas/la-pequena-fenicia/comic': '/novelas/la-pequena-fenicia',
    '/lector': '/novelas',

    // Personajes (antes /fichas)
    '/fichas': '/personajes',
    '/fichas/el-detective': '/personajes/el-detective',
    '/fichas/abigail-perez': '/personajes/abigail-perez',
    '/fichas/ray-salazar': '/personajes/ray-salazar',
    '/fichas/natalia-clemente': '/personajes/natalia-clemente',
    '/fichas/eva-hernandez': '/personajes/eva-hernandez',

    // Cronología e historias (antes /expedientes)
    '/expedientes': '/cronologia',
    '/expedientes/el-pacto-1962': '/historias/el-pacto',
    '/expedientes/el-pacto': '/historias/el-pacto',
    '/expedientes/la-tormenta-perfecta': '/historias/la-tormenta-perfecta',
    '/expedientes/la-ciudad-de-la-libertad': '/historias/la-ciudad-de-la-libertad',
    '/expedientes/la-costa-nostra': '/historias/la-costa-nostra',
    '/expedientes/anos-70-la-costa-nostra': '/historias/la-costa-nostra',
    '/expedientes/la-transicion': '/historias/la-transicion',
    '/expedientes/jet-set': '/historias/jet-set',
    '/expedientes/anos-80-jet-set': '/historias/jet-set',
    '/expedientes/perestroika': '/historias/perestroika',
    '/expedientes/anos-90-perestroika': '/historias/perestroika',
    '/expedientes/la-gran-fenicia': '/historias/la-gran-fenicia',
    '/expedientes/anos-00-la-gran-fenicia': '/historias/la-gran-fenicia',
    '/expedientes/diario-reglas-01': '/historias/diario-reglas-01',
    '/expedientes/dossier-fenicia': '/historias/dossier-fenicia',

    // La Mirada de Eva unificada (antes /contramarea y /filtraciones/la-mirada-de-eva)
    '/contramarea': '/la-mirada-de-eva',
    '/filtraciones/la-mirada-de-eva': '/la-mirada-de-eva',
    '/filtraciones/la-mirada-de-eva/boke-noir': '/la-mirada-de-eva/boke-noir',
    '/filtraciones/la-mirada-de-eva/resenas': '/la-mirada-de-eva/resenas',
    '/filtraciones/la-mirada-de-eva/resenas/las-reglas-de-la-noche': '/la-mirada-de-eva/resenas/las-reglas-de-la-noche',
    '/filtraciones/la-mirada-de-eva/resenas/la-sota-de-corazones': '/la-mirada-de-eva/resenas/la-sota-de-corazones',
    '/filtraciones/la-mirada-de-eva/resenas/la-pequena-fenicia': '/la-mirada-de-eva/resenas/la-pequena-fenicia',
    '/filtraciones/la-mirada-de-eva/noticias': '/la-mirada-de-eva/noticias',
    '/filtraciones/la-mirada-de-eva/noticias/disparos-junto-al-puerto': '/la-mirada-de-eva/noticias/disparos-junto-al-puerto',
    '/filtraciones/la-mirada-de-eva/noticias/eva-anfitriona-portal': '/la-mirada-de-eva/noticias/eva-anfitriona-portal',
    '/filtraciones/la-mirada-de-eva/noticias/ray-salazar-villa-costa-del-sol': '/la-mirada-de-eva/noticias/ray-salazar-villa-costa-del-sol',
    '/filtraciones/la-mirada-de-eva/noticias/resena-la-sota-de-corazones': '/la-mirada-de-eva/noticias/resena-la-sota-de-corazones',
    '/filtraciones/la-mirada-de-eva/noticias/intoxicaciones-burundanga-puerto-banus': '/la-mirada-de-eva/noticias',

    // Retirada temporal de pruebas de cómic no canónicas
    '/abigail': '/historias',
    '/abigail-ep01': '/historias',
    '/abigail-muestra': '/historias',
  },
  build: {
    format: 'directory',
  },
  server: {
    // @ts-ignore
    port: Number(globalThis.process?.env?.PORT ?? 4321),
  },
  vite: {
    server: {
      watch: {
        ignored: [
          '**/*.tmp.*',
          '**/.*.tmp.*',
          '**/*.swp',
          '**/*~',
          '**/.DS_Store',
        ],
      },
    },
  },
});
