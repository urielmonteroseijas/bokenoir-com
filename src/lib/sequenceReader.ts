import type { CollectionEntry } from 'astro:content';
import type { BookShowReader } from '../data/showreaderData';
import { showreaderBooks } from '../data/showreaderData';
import { existsSync } from 'node:fs';
import path from 'node:path';

type PublicSequence = CollectionEntry<'secuencias'>;

function publicAssetExists(url?: string): boolean {
  return !!url && !/^https?:\/\//i.test(url) && existsSync(path.join(process.cwd(), 'public', url.replace(/^\//, '')));
}

/** Adapta una secuencia editorial al lector común sin duplicar su contenido. */
export function sequenceReaderBook(sequence: PublicSequence, cover: string): BookShowReader {
  return {
    bookId: sequence.id,
    kind: 'episode',
    title: sequence.data.title,
    cover,
    description: sequence.data.intro,
    blocks: [{
      id: sequence.id,
      title: sequence.data.eyebrow,
      subtitle: sequence.data.era,
      cover,
      scenesCountLabel: `${sequence.data.slides.length} escenas`,
      scenes: sequence.data.slides.map((slide, index) => ({
        id: `${sequence.id}-${index + 1}`,
        title: slide.titulo,
        eyebrow: `${sequence.data.eyebrow} · ${slide.anio}`,
        location: slide.anio,
        summary: slide.descripcion,
        quote: '',
        illustration: publicAssetExists(slide.imagen) ? slide.imagen : undefined,
        content: [slide.texto],
      })),
    }],
  };
}

/** Construye el índice cronológico del canon y reutiliza la lectura canónica de El pacto. */
export function canonChronologyBook(sequences: PublicSequence[], cover: string): BookShowReader {
  const entries = sequences.map(sequence => {
    const adapted = sequenceReaderBook(sequence, cover);
    const year = Number((sequence.data.era.match(/(?:19|20)\d{2}/) ?? ['9999'])[0]);
    const firstIllustration = sequence.data.slides.find(slide => publicAssetExists(slide.imagen))?.imagen;
    return {
      year,
      block: {
        ...adapted.blocks[0],
        title: sequence.data.title,
        eyebrow: sequence.data.era,
        subtitle: sequence.data.intro,
        cover: firstIllustration || cover,
      },
    };
  });
  const pacto = showreaderBooks.find(book => book.bookId === 'el-pacto');
  if (pacto) {
    entries.push({
      year: 1962,
      block: {
        ...pacto.blocks[0],
        title: 'El pacto',
        eyebrow: 'MÁLAGA · DICIEMBRE DE 1962',
        subtitle: 'Málaga · diciembre de 1962 · episodio fundacional',
      },
    });
  }
  entries.sort((a, b) => a.year - b.year || a.block.title.localeCompare(b.block.title, 'es'));
  return {
    bookId: 'cronologia-boke-noir',
    kind: 'collection',
    title: 'Cronología Boke Noir',
    cover,
    description: 'Recorrido cronológico por los episodios publicados del canon Boke Noir.',
    provenance: 'Este episodio forma parte de La Pequeña Fenicia, novela en desarrollo.',
    blocks: entries.map(entry => entry.block),
  };
}
