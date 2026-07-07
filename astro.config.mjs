// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bokenoir.com',
  trailingSlash: 'never',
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
    '/novelas/la-sota-de-corazones': '/filtraciones/la-sota-de-corazones',
    '/novelas/la-pequena-fenicia': '/filtraciones/la-pequena-fenicia',
  },
  build: {
    format: 'directory',
  },
  server: {
    // Respeta la env var PORT si viene del preview tool (auto-asignada
    // cuando 4321 está ocupado). Cae a 4321 en dev local normal.
    port: Number(process.env.PORT ?? 4321),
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
