const fs = require('fs');
const path = require('path');

const contentDir = 'C:\\05_BOKE_NOIR\\10_WEB\\bokenoir-com\\content\\novels\\boke-noir\\las-reglas-de-la-noche';
const outputFilePath = 'C:\\05_BOKE_NOIR\\10_WEB\\bokenoir-com\\src\\data\\showreaderData.ts';

// Helper to parse frontmatter and body paragraphs
function parseMarkdownFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const parts = content.split(/^---$/m);
  if (parts.length < 3) {
    throw new Error(`Invalid markdown frontmatter in file: ${filePath}`);
  }
  
  const yamlStr = parts[1];
  const bodyStr = parts.slice(2).join('---');
  
  const metadata = {};
  const lines = yamlStr.split('\n');
  
  for (let line of lines) {
    line = line.trim();
    if (!line) continue;
    
    const colonIndex = line.indexOf(':');
    if (colonIndex > 0) {
      const key = line.slice(0, colonIndex).trim();
      let val = line.slice(colonIndex + 1).trim();
      
      // Clean string values from surrounding quotes
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      
      // Basic type casting
      if (val === 'true') {
        metadata[key] = true;
      } else if (val === 'false') {
        metadata[key] = false;
      } else if (key === 'chapter') {
        metadata[key] = Number(val);
      } else {
        metadata[key] = val;
      }
    }
  }
  
  // Split body into paragraphs, keeping double newlines as separate elements
  const paragraphs = bodyStr
    .split(/\r?\n\s*\r?\n/)
    .map(p => p.trim())
    .filter(p => p.length > 0);
    
  return { metadata, paragraphs };
}

// Chapter subfolders to read
const chapterFolders = [
  { folder: 'intro', id: 'introduccion', defaultCover: '/images/characters/detective-despacho.jpg' },
  { folder: 'chapter-01', id: 'capitulo-1', defaultCover: '/images/characters/abigail-perez.jpg' },
  { folder: 'chapter-02', id: 'capitulo-2', defaultCover: '/images/covers/noches-cover.jpg' },
  { folder: 'chapter-03', id: 'capitulo-3', defaultCover: '/images/locations/villa-ferdinand.jpg' }
];

console.log(`Starting parsing from content directory: ${contentDir}`);

const lasReglasBlocks = [];

for (const chInfo of chapterFolders) {
  const folderPath = path.join(contentDir, chInfo.folder);
  if (!fs.existsSync(folderPath)) {
    console.error(`Warning: Chapter folder not found: ${folderPath}`);
    continue;
  }
  
  const files = fs.readdirSync(folderPath)
    .filter(f => f.endsWith('.md'))
    .sort(); // Alphabetic sorting on file prefix (e.g. 01.01-..., 01.02-...)
    
  console.log(`Processing folder [${chInfo.folder}]: found ${files.length} scenes.`);
  
  const scenes = [];
  let blockTitle = '';
  let blockSubtitle = '';
  
  for (const file of files) {
    const filePath = path.join(folderPath, file);
    try {
      const { metadata, paragraphs } = parseMarkdownFile(filePath);
      
      // Determine Block info from first scene
      if (scenes.length === 0) {
        if (metadata.isIntro || metadata.chapter === 0) {
          blockTitle = 'INTRODUCCIÓN';
        } else {
          const label = metadata.chapterLabel ? metadata.chapterLabel.toUpperCase() : `CAPÍTULO ${metadata.chapter}`;
          const title = metadata.chapterTitle ? metadata.chapterTitle.toUpperCase() : '';
          blockTitle = title ? `${label}: ${title}` : label;
        }
        
        blockSubtitle = metadata.chapterSubtitle || metadata.summary || '';
      }
      
      // Format scene
      const sceneId = metadata.sceneId || '00';
      const sceneObj = {
        id: `escena-${sceneId.replace('.', '-')}`,
        title: metadata.title || 'Escena',
        eyebrow: (metadata.povTag || 'POV · El Detective').toUpperCase(),
        location: (metadata.meta || '').toUpperCase(),
        summary: metadata.summary || '',
        quote: metadata.imageDesc || metadata.bait || '',
        illustration: metadata.imagePath || chInfo.defaultCover,
        content: paragraphs
      };
      
      scenes.push(sceneObj);
    } catch (e) {
      console.error(`Error parsing file ${file}:`, e);
    }
  }
  
  if (scenes.length > 0) {
    lasReglasBlocks.push({
      id: chInfo.id,
      title: blockTitle,
      subtitle: blockSubtitle,
      cover: chInfo.defaultCover,
      scenesCountLabel: `${scenes.length} escenas · BORRADOR DE LECTURA`,
      scenes: scenes
    });
  }
}

console.log(`Successfully compiled "Las Reglas de la Noche" with ${lasReglasBlocks.length} chapters.`);

// Generate the TS file content
const fileContent = `export interface Scene {
  id: string;
  title: string;
  eyebrow: string;
  location: string;
  summary: string;
  quote: string;
  illustration: string;
  content: string[];
}

export interface ReadingBlock {
  id: string;
  title: string;
  subtitle: string;
  cover: string;
  scenesCountLabel: string;
  scenes: Scene[];
}

export interface BookShowReader {
  bookId: string;
  title: string;
  cover: string;
  description: string;
  blocks: ReadingBlock[];
}

export const showreaderBooks: BookShowReader[] = [
  {
    bookId: 'las-reglas-de-la-noche',
    title: 'Las reglas de la noche',
    cover: '/images/covers/noches-cover.jpg',
    description: 'Elige por donde entrar. Puedes leer un bloque completo o abrir sus escenas como mapa de revisión editorial.',
    blocks: ${JSON.stringify(lasReglasBlocks, null, 2)}
  },
  {
    bookId: 'la-sota-de-corazones',
    title: 'La Sota de Corazones',
    cover: '/images/covers/sota-cover.jpg',
    description: 'Elige por donde entrar. Explora el prólogo y primer capítulo de la segunda novela del detective.',
    blocks: [
      {
        id: 'prologo',
        title: 'Prólogo',
        subtitle: 'Un cadáver en el paseo marítimo de Málaga con un naipe sobre el pecho arrastra de vuelta al inspector Ruiz a una pesadilla que creía olvidada.',
        cover: '/images/covers/sota-cover.jpg',
        scenesCountLabel: '3 escenas · REVISION DRAFT',
        scenes: [
          {
            id: 'escena-00-01',
            title: 'El naipe',
            eyebrow: 'PRÓLOGO · LA SOTA DE CORAZONES',
            location: 'AMANECER · PASEO MARÍTIMO DE MÁLAGA',
            summary: 'Encuentran el cuerpo de un hombre boca arriba con la Sota de Corazones colocada sobre el pecho.',
            quote: 'Las leyendas no dejan cadáveres, inspector.',
            illustration: '/images/covers/sota-cover.jpg',
            content: [
              "Encontraron el cuerpo al amanecer, cuando el sol apenas comenzaba a teñir el horizonte del mar de Alborán de tonos anaranjados. El hombre yacía boca arriba en el paseo marítimo de Málaga, con los ojos muy abiertos mirando al cielo como si buscara respuestas en las nubes.",
              "Sobre su pecho, colocada con precisión casi quirúrgica sobre una camisa blanca impecable, había una carta de la baraja española: la Sota de Corazones. El inspector Ruiz fue el primero de la brigada en llegar. Veterano de treinta años en el cuerpo, había visto casi de todo. O eso creía hasta ese momento.",
              "—Es el tercero este mes —murmuró su compañera, una detective joven con más ambición que experiencia—. Mismo modus operandi, Ruiz. La carta está intacta, limpia de sangre.\\n\\n—La Sota de Corazones —Ruiz pronunció el nombre en voz baja, como si fuera una maldición antigua—. Creía que era una leyenda urbana de los bajos fondos.\\n\\n—Las leyendas no dejan cadáveres en mitad del paseo marítimo, inspector."
            ]
          }
        ]
      },
      {
        id: 'capitulo-1',
        title: 'El regreso',
        subtitle: 'El inspector Ruiz localiza al detective retirado en un bar de Málaga para pedirle ayuda con el asesino de la carta.',
        cover: '/images/characters/ray-salazar.jpg',
        scenesCountLabel: '4 escenas · REVISION DRAFT',
        scenes: [
          {
            id: 'escena-01-01',
            title: 'El Regreso',
            eyebrow: 'CAPÍTULO 01 · EL REGRESO',
            location: 'NOCHE · BAR LA TRAMPA, MÁLAGA',
            summary: 'El detective recibe una llamada telefónica del inspector Ruiz mientras se esconde de su pasado en un bar de Málaga.',
            quote: 'Dicen que uno no puede escapar de su pasado. Empezaba a creer que tenían razón.',
            illustration: '/images/characters/ray-salazar.jpg',
            content: [
              "Dicen que uno no puede escapar de su pasado. Después de dos años intentándolo, escondiéndome entre pensiones baratas y tabernas donde a nadie le importa cómo te llamas, empezaba a creer que tenían razón.",
              "Estaba sentado al fondo de un bar de mala muerte cerca de la estación de tren de Málaga cuando mi teléfono desechable vibró. Un número que no reconocía, pero un prefijo que me hizo apretar los dientes. La Costa del Sol. Mi antiguo territorio.",
              "—Pensé que habías cambiado de número, jefe —dije a modo de saludo al descolgar.\\n\\n—Y yo pensé que habías dejado el negocio y te habías largado del país —respondió el inspector Ruiz. Su voz sonaba ronca, más vieja y cansada que nunca—. Pero parece que ambos seguimos mintiendo bastante mal."
            ]
          }
        ]
      }
    ]
  },
  {
    bookId: 'la-pequena-fenicia',
    title: 'La Pequeña Fenicia',
    cover: '/images/covers/fenicia-cover.jpg',
    description: 'El manuscrito y las pistas de la tercera entrega están custodiados bajo secreto. Accede al borrador confidencial.',
    blocks: [
      {
        id: 'borrador-confidencial',
        title: 'Borrador Confidencial',
        subtitle: 'Información clasificada. Las tramas y la cronología que unen el pasado de la Costa del Sol con el presente de Ray Salazar y Natalia Clemente.',
        cover: '/images/characters/natalia-clemente.jpg',
        scenesCountLabel: 'ACCESO RESTRINGIDO',
        scenes: [
          {
            id: 'escena-secreta',
            title: 'Borrador Secreto',
            eyebrow: 'DOCUMENTO RESERVADO · LPF',
            location: 'DESCONOCIDO · ARCHIVO CANON',
            summary: 'Acceso restringido para cómplices del universo Boke Noir.',
            quote: 'El Pacto. La Traición. El Retorno. Todo confluye en La Buganvilla.',
            illustration: '/images/characters/natalia-clemente.jpg',
            content: [
              "ADVERTENCIA DE SEGURIDAD: El expediente de 'La Pequeña Fenicia' está bajo custodia de la agente Natalia Clemente. La novela recorre el pasado oculto de Marbella en los años sesenta y setenta, conectando con el regreso de Ray Salazar desde Nueva York.",
              "Si quieres ser el primero en recibir los despachos confidenciales, leer capítulos en borrador y enterarte de la fecha de publicación oficial, únete a la red a través de Instagram.",
              "Mantente alerta. El Boke Noir no solo se lee; se habita. Nos vemos en los chiringuitos de la Costa del Sol o en el perfil de Instagram @urielmonteroseijas."
            ]
          }
        ]
      }
    ]
  }
];
`;

fs.writeFileSync(outputFilePath, fileContent, 'utf-8');
console.log(`Successfully generated showreaderData.ts at ${outputFilePath}`);
