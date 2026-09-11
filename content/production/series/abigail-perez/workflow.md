# Workflow de producción — Abigaíl Pérez, Detective & Hacker

**Objetivo:** producir microdramas independientes de 60–90 segundos con identidad visual estable y un proceso fácil de repetir.

## Principio operativo

Cada episodio atraviesa ocho etapas y cuatro puertas de aprobación. No se generan planos definitivos antes de aprobar la historia y el tiempo; no se monta antes de aprobar la identidad de los planos.

```text
Tema → Brief → Guion cronometrado → Planos → Generación → Montaje → Control → Publicación
          ▲             ▲                         ▲                    ▲
       Puerta 1      Puerta 2                  Puerta 3             Puerta 4
```

## 1. Tema de Eva

### Entrada

Un problema contemporáneo adecuado para Contramarea: sumisión química, difusión no consentida de imágenes, estafas afectivas, suplantación, acoso digital o extorsión.

### Trabajo

- Decidir si la apertura es una noticia real documentada o una noticia diegética del universo.
- Redactar una intervención de Eva de 15–30 palabras.
- Evitar cifras, fechas o atribuciones que no puedan sostenerse.
- Definir qué conoce Eva y qué permanece oculto hasta el caso de Abigaíl.

### Salida

Tema, frase de Eva y fuente o marca explícita de ficción.

## 2. Brief del caso

Completar en una sola página:

- Logline.
- Víctima o persona amenazada.
- Antagonismo.
- Mecanismo del daño.
- Papel de Abigaíl.
- Giro principal.
- Resolución.
- Riesgos de representación.

### Puerta 1 — concepto

Se aprueba únicamente si hay un caso comprensible, un giro y una resolución que caben en una frase cada uno.

## 3. Guion cronometrado

Escribir primero para 90 segundos. Crear la versión de 60 segundos eliminando información, no acelerando artificialmente las voces.

- Eva: 6–8 s.
- Portada: 2–3 s.
- Acto I: 14–21 s.
- Acto II: 22–33 s.
- Acto III: 16–23 s.

Cada intervención debe incluir duración estimada. La lectura completa se prueba en voz alta o con una voz temporal.

### Puerta 2 — historia y tiempo

- Se entiende sin contexto externo.
- No depende de otro episodio.
- El desencadenante aparece antes del segundo 30.
- Solo existe un giro principal.
- La duración medida no supera 90 segundos.

## 4. Desglose de planos

Crear una tabla con código, tiempo, personaje, acción, encuadre, diálogo, referencia y movimiento.

Convención:

- `EVA-01`, `EVA-02`: apertura de Contramarea.
- `TIT-01`: portada.
- `A1-01`, `A1-02`: Acto I.
- `A2-01`, `A2-02`: Acto II.
- `A3-01`, `A3-02`: Acto III.
- `OUT-01`: salida opcional.

Un plano generado no debe contener texto, rótulos, subtítulos ni marcas. Se incorporan en montaje.

## 5. Generación

### Orden

1. Generar primero el plano de Abigaíl con mayor dificultad facial.
2. Compararlo con `content/production/characters/abigail-perez/references/`.
3. Aprobar una imagen o fotograma ancla para el episodio.
4. Generar los demás planos usando los vídeos `motion-primary` y el ancla del episodio.
5. Generar la pieza de Eva por separado con sus propias referencias.

### Gestión de resultados

- `generations/raw/`: salidas intactas del modelo.
- `generations/approved/`: tomas aceptadas para montaje.
- `generations/rejected/`: fallos útiles para diagnóstico.
- `generations/log.md`: modelo, parámetros, referencias, prompt y motivo de aprobación o rechazo.

Nunca sobrescribir una generación. El nombre incluye plano y variante: `A2-03_v01.mp4`.

### Puerta 3 — imagen y movimiento

- Rostro estable durante todo el clip.
- Perfil, mandíbula, ojos, pecas y cabello coherentes.
- Movimiento corporal plausible.
- Labios y voz sincronizados si hay diálogo.
- Sin texto inventado, manos rotas ni objetos que mutan.
- Vestuario y luz compatibles con los planos contiguos.

## 6. Montaje

Orden recomendado:

1. Montaje mudo para comprobar comprensión visual.
2. Diálogos y voz de Eva.
3. Ambientes y efectos.
4. Música.
5. Portada y grafismos.
6. Subtítulos.

Mantener dos líneas de tiempo cuando sea posible:

- `MASTER_90`: versión narrativa completa.
- `CUT_60`: versión comprimida.

## 7. Control final

Completar `qc.md` y revisar el archivo exportado, no solo la línea de tiempo.

### Puerta 4 — publicación

- Duración y relación de aspecto correctas.
- Identidad de Abigaíl y Eva aprobada.
- Caso comprensible sin sonido.
- Subtítulos revisados manualmente.
- Niveles de voz consistentes.
- Sin spoilers ni afirmaciones reales sin fuente.
- Aviso de contenido cuando corresponda.
- El archivo maestro y el proyecto de edición están archivados.

## 8. Entregables

Por episodio:

- `EPXX-master-90s.mp4`.
- `EPXX-cut-60s.mp4` si procede.
- `EPXX-clean.mp4` sin subtítulos ni grafismos.
- `EPXX-captioned.mp4` con subtítulos incrustados.
- `EPXX.srt`.
- Imagen de portada.
- Sinopsis corta.
- Transcripción.
- Metadatos y texto de publicación.

## Automatización útil cuando el flujo sea estable

- Crear la carpeta y documentos de un episodio desde la plantilla.
- Medir automáticamente duración, resolución, fps y presencia de audio.
- Extraer hojas de contacto de cada generación.
- Detectar archivos que no respetan la convención de nombres.
- Preparar el parte de estado de episodios.
- Generar un informe de control, sin aprobar ni publicar automáticamente.

La aprobación creativa de las cuatro puertas sigue siendo humana.
