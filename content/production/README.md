# Producción audiovisual de personajes

Este directorio reúne el material de trabajo de las piezas audiovisuales de Boke Noir. No forma parte del contenido público del sitio.

## Estructura

Cada personaje dispone de:

- `identity.md`: identidad visual, invariantes, variables y decisiones pendientes.
- `references/`: material fuente. `face-primary` fija el detalle facial y los vídeos `motion-primary` fijan la identidad en movimiento.
- `tests/`: lotes de prueba sin aprobar.
- `approved/`: resultados que superan la rúbrica y pueden reutilizarse como referencia.
- `rejected/`: resultados conservados para documentar fallos y evitar repetirlos.

## Regla de trabajo

1. Toda generación debe declarar el personaje y la versión de su identidad.
2. La referencia `face-primary` tiene prioridad sobre cualquier descripción textual antigua en imagen fija. Para vídeo, los clips `motion-primary` son la referencia temporal principal y `face-primary` resuelve los detalles finos.
3. Las imágenes marcadas como `legacy` solo aportan vestuario, tono o encuadre, nunca identidad facial.
4. Una prueba no se convierte en referencia por parecer atractiva: debe aprobarse explícitamente y registrarse en `identity.md`.
5. Los diálogos, rótulos y grafismos se añaden en postproducción; no se generan dentro de la imagen.

## Primera prueba común

El primer lote de cada personaje será una hoja de consistencia de seis planos:

1. Primer plano frontal neutro.
2. Tres cuartos mirando a cámara.
3. Perfil completo.
4. Plano medio sentado.
5. Plano medio caminando.
6. Primer plano con la emoción característica del personaje.

Se mantienen iguales iluminación, lente, relación de aspecto, semilla o referencia, modelo y parámetros. Solo cambia el plano o la acción.

## Criterio de aprobación

Cada imagen o clip se puntúa sobre 100:

- Identidad facial: 40.
- Edad aparente y rasgos físicos: 15.
- Cabello: 10.
- Expresión y lenguaje corporal: 10.
- Vestuario y accesorios: 10.
- Estética Boke Noir: 10.
- Errores anatómicos o artefactos: 5.

Una pieza necesita 85 puntos para pasar a `approved/`. Cualquier deriva clara de identidad facial provoca rechazo aunque la puntuación total fuera suficiente.
