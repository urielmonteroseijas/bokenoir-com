// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bokenoir.com',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
  server: {
    port: 4321,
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
