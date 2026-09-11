#!/usr/bin/env node

/**
 * Script de generación de imágenes consistentes para Boke Noir usando Gemini Imagen 3.
 * 
 * Uso:
 *   node scripts/generate-character-image.js --char <slug> --action "<accion>" --ratio <aspectRatio>
 * 
 * Ejemplo:
 *   node scripts/generate-character-image.js --char abigail-perez --action "sentada en una cafetería del paseo marítimo de Marbella, mirando un portátil con preocupación" --ratio 3:4
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Clave de API desde el entorno
const apiKey = process.env.GEMINI_API_KEY;

// 1. Registro de Descriptores Físicos para Consistencia de Personajes
const CHARACTER_DESCRIPTORS = {
  'abigail-perez': {
    name: 'Abigaíl Pérez',
    description: 'A 27-year-old Spanish woman hacker, lean athletic build, long chestnut-brown hair with subtly lighter ends and a natural center part, blue-gray eyes, fair skin with visible freckles, expressive intelligent face, approachable and slightly irreverent energy. Thin round metal glasses are optional and used mainly while working.'
  },
  'ray-salazar': {
    name: 'Ray Salazar',
    description: 'A 40-year-old Spanish man, sophisticated and wealthy tech-entrepreneur look, clean-shaven with sharp features, well-tailored modern casual clothing, corporate hacker vibe, self-assured expression.'
  },
  'natalia-clemente': {
    name: 'Natalia Clemente',
    description: 'A 32-year-old Spanish female police detective, athletic build, practical dark clothing, serious and determined expression, dark hair tied back in a pony tail, professional and observant look.'
  },
  'eva-hernandez': {
    name: 'Eva Hernández',
    description: 'A 30-year-old Spanish female independent journalist, refined and striking without looking like a celebrity, shoulder-length wavy dark-blonde to golden hair, light blue eyes, fair natural skin with subtle freckles, elegant smart-casual clothing, controlled analytical gaze, carrying a small digital voice recorder.'
  },
  'el-detective': {
    name: 'El Detective (Capablanca)',
    description: 'A Spanish male private investigator in his late 30s, rugged build, mysterious silhouette, dark trench coat or leather jacket, low-key lighting shadowing his face, enigmatic look, sargent look.'
  }
};

// 2. Definición del Estilo Visual Consistente (Mediterranean Noir)
const BASE_STYLE = "Realistic cinematic 35mm film photograph, Mediterranean noir aesthetic, warm gold and amber lighting tones, deep dramatic shadows, high contrast, analog film grain, taken in Marbella, highly detailed, professional photography, masterpiece.";

// 3. Procesamiento de Argumentos de Consola
function parseArgs() {
  const args = process.argv.slice(2);
  const params = {
    character: '',
    action: 'standing in Marbella, looking at the camera',
    ratio: '3:4' // default format for dossiers
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--char' || args[i] === '-c') {
      params.character = args[i + 1];
      i++;
    } else if (args[i] === '--action' || args[i] === '-a') {
      params.action = args[i + 1];
      i++;
    } else if (args[i] === '--ratio' || args[i] === '-r') {
      params.ratio = args[i + 1];
      i++;
    }
  }
  return params;
}

async function run() {
  const params = parseArgs();

  // Validaciones iniciales
  if (!apiKey) {
    console.error('\x1b[31mError: La variable de entorno GEMINI_API_KEY no está configurada.\x1b[0m');
    console.log('\nPor favor, ejecuta el script definiendo la clave:');
    console.log('  $env:GEMINI_API_KEY="tu_clave_aqui"; node scripts/generate-character-image.js ...\n');
    process.exit(1);
  }

  if (!params.character || !CHARACTER_DESCRIPTORS[params.character]) {
    console.error('\x1b[31mError: Debes especificar un personaje válido usando --char.\x1b[0m');
    console.log('\nPersonajes disponibles:');
    Object.keys(CHARACTER_DESCRIPTORS).forEach(key => {
      console.log(`  - ${key} (${CHARACTER_DESCRIPTORS[key].name})`);
    });
    console.log('\nEjemplo: node scripts/generate-character-image.js --char abigail-perez --action "en el paseo marítimo"');
    process.exit(1);
  }

  const charInfo = CHARACTER_DESCRIPTORS[params.character];
  
  // Construcción del Prompt Final Integrado
  const fullPrompt = `${charInfo.description} She/He is ${params.action}. ${BASE_STYLE}`;

  console.log(`\n\x1b[33m=== GENERADOR DE IMÁGENES BOKE NOIR ===\x1b[0m`);
  console.log(`\x1b[36mPersonaje:\x1b[0m  ${charInfo.name} (${params.character})`);
  console.log(`\x1b[36mAcción:\x1b[0m     ${params.action}`);
  console.log(`\x1b[36mRelación:\x1b[0m   ${params.ratio}`);
  console.log(`\x1b[36mPrompt:\x1b[0m     "${fullPrompt}"\n`);
  console.log(`Generando imagen con Imagen 3...`);

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:generateImages?key=${apiKey}`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: fullPrompt,
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: params.ratio
      })
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new Error(`API Error (${response.status}): ${errBody}`);
    }

    const data = await response.json();
    
    if (!data.generatedImages || data.generatedImages.length === 0) {
      throw new Error('La respuesta de la API no contiene imágenes.');
    }

    const base64Data = data.generatedImages[0].image.imageBytes;
    const buffer = Buffer.from(base64Data, 'base64');

    // Directorio de destino: public/images/characters/generated/
    const targetDir = path.join(__dirname, '..', 'public', 'images', 'characters', 'generated');
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const timestamp = Date.now();
    const fileName = `${params.character}-${timestamp}.jpg`;
    const targetPath = path.join(targetDir, fileName);

    fs.writeFileSync(targetPath, buffer);

    console.log(`\n\x1b[32m✔ ¡Imagen generada con éxito!\x1b[0m`);
    console.log(`Guardada en: \x1b[35m/images/characters/generated/${fileName}\x1b[0m`);
    console.log(`Ruta absoluta: ${targetPath}\n`);

  } catch (error) {
    console.error(`\n\x1b[31mError durante la generación de la imagen:\x1b[0m`, error.message);
    process.exit(1);
  }
}

run();
