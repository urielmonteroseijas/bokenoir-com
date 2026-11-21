// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://bokenoir.com',
  trailingSlash: 'never',
  // Sitio estático por defecto; las rutas de cuenta, administración y
  // contenido restringido declaran `prerender = false` y se sirven en Vercel.
  output: 'static',
  adapter: vercel(),
  devToolbar: {
    enabled: false,
  },
  // Migración de nomenclatura (2026): Personajes → Fichas, Novelas → Filtraciones.
  // Entradas explícitas por slug para garantizar el fichero de redirección en
  // build estático (no dependemos de la enumeración de rutas dinámicas).
  redirects: {
    '/personajes': '/fichas',
    '/personajes/el-detective': '/fichas/el-detective',
    '/personajes/abigail-perez': '/fichas/abigail-perez',
    '/personajes/ray-salazar': '/fichas/ray-salazar',
    '/personajes/natalia-clemente': '/fichas/natalia-clemente',
    '/novelas': '/filtraciones',
    '/novelas/las-reglas-de-la-noche': '/filtraciones/las-reglas-de-la-noche',
    '/novelas/las-reglas-de-la-noche/comic': '/filtraciones/las-reglas-de-la-noche/comic',
    '/novelas/la-sota-de-corazones': '/filtraciones/la-sota-de-corazones',
    '/novelas/la-sota-de-corazones/comic': '/filtraciones/la-sota-de-corazones/comic',
    '/novelas/la-pequena-fenicia': '/filtraciones/la-pequena-fenicia',
    '/novelas/la-pequena-fenicia/comic': '/filtraciones/la-pequena-fenicia/comic',
    // Expedientes = galerías (2026-09): un slug por capítulo gráfico.
    '/expedientes/el-pacto-1962': '/expedientes/el-pacto',
  },
  build: {
    format: 'directory',
  },
  server: {
    // Respeta la env var PORT si viene del preview tool (auto-asignada
    // cuando 4321 está ocupado). Cae a 4321 en dev local normal.
    // @ts-ignore
    port: Number(globalThis.process?.env?.PORT ?? 4321),
  },
  vite: {
    server: {
      watch: {
        // Windows: editores y procesos de escritura atómica crean ficheros
        // temporales tipo `<archivo>.tmp.<pid>.<timestamp>`. El watcher de
        // Astro los detecta, intenta `statSync` y para entonces ya están
        // renombrados/borrados → UnhandledRejection (ENOENT). Los ignoramos.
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
