# CONTENIDO MVP — bokenoir.com

Pasada de **estructura y copy real** sobre el sitemap MVP (5 rutas + 4 fichas de personaje), antes de empezar a implementar. Cruza tres fuentes:

1. **Canon** en `00_UNIVERSO/` (fuente de verdad — `CANON_PROVISIONAL.md`, fichas de personaje, índices de novela).
2. **Textos pulidos de MiniMax** (`_archivo/minimax-export/` — manifiesto, sinopsis, modal del sello, sello "Si no tiene este sello…").
3. **Textos puntuales más afilados de Lovable** (`_archivo/lovable-export/src/pages/Index.tsx` — formulaciones tipo "Black Mirror comiendo jamón").

Donde no hay material canónico ni reaprovechable, se marca el hueco como **❶ DECISIÓN HUMANA** numerada al final.

---

## 0. Reglas de filtrado canon → web pública

El canon contiene **spoilers mayores** (sección 8 de `CANON_PROVISIONAL.md`) que **no pueden aparecer** en una web de marca dirigida a lectores potenciales. Filtros aplicados a todo este documento:

- ❌ **Nunca** mencionar la identidad real de Moriarty, ni a Bahía como antagonista, ni la manipulación del equipo, ni Ferdinand / "Señor X" / Dieter, ni el "doble congelado", ni la bomba como maniobra, ni nada de la sección 8 del canon.
- ❌ **Nunca** dar nombre al Detective (anonimato canónico obligatorio).
- ✅ Sí se pueden usar: oficio del personaje, lugar de residencia, hábitos públicos (ron, infusiones, ajedrez online sin alias rival), origen militar UOE, secuelas físicas declaradas, vínculo declarado con otros personajes a nivel de superficie.
- ✅ Para *La Pequeña Fenicia* (en borrador, no publicada) se mantiene la línea de comunicación que el autor ya usaba en MiniMax: estado "Próximamente / En desarrollo", una sinopsis muy general, **sin** datos concretos de trama (la novela cubre el arco completo de Bahía y revela cosas que la web no debe quemar).
- ✅ Para Ray Salazar y Natalia Clemente (protagonistas de LPF, novela aún sin publicar): biografía deliberadamente elíptica, más mood que datos. Para Natalia, además, no hay ficha canónica todavía en `00_UNIVERSO/` — se construye sobre lo mínimo que el autor decida revelar.

### Cast del MVP — protagonistas de la saga publicada

Los protagonistas canónicos son **El Detective + Abigaíl Pérez** (RN + LSC) y **Ray Salazar + Natalia Clemente** (LPF). Bahía y Carmona quedan **fuera de `/personajes` en Fase 1** — son secundarios narrativos: aparecen mencionados en sinopsis, pero no llevan ficha pública. Cuando se incorporen orbitales del universo o spinoffs (la cuarta novela centrada en Bahía es ya canon previsto, ver §6 de su ficha), se reincorporan.

### El Detective sin identidad visual (canon, 2026-05-09)

Las dos novelas que protagoniza están escritas íntegramente en primera persona. Decisión canónica del autor: **no se le crea identidad visual**. En la web, todo lo "del Detective" se ve **desde sus ojos** — cámara subjetiva. Esto se alinea con la filosofía del Show Reader (`bokenoir.showreader.com`) que el CLAUDE.md raíz ya canonizaba como POV. Implicaciones, **revisadas 2026-05-09**:

- En el **mapa orbital de Home**, el Detective ya **no es el núcleo** (esa decisión fue revertida): el núcleo pasa a ser **La Buganvilla**, pieza física del universo que cubre las tres novelas. El Detective se accede desde el grid `/personajes` debajo.
- En `/personajes` (índice), la tarjeta del Detective lleva como icono un **rey de ajedrez** estilizado — referencia directa a su alias canónico **Capablanca** en partidas online (RN cap. 02). Es abstracto, simbólico, encaja en círculo y no rompe el anonimato.
- En `/personajes/el-detective` (ficha individual), la cabecera es una **composición POV explícita** del **despacho del Detective**: diploma de Academia de Policía con el nombre tapado por la lámpara de banquero, botella de Havana Club 7 años, pies sobre la mesa, tablón de investigación. Refuerza el anonimato canónico de forma metonímica — el título existe, el nombre no. Atmosférica, narrativa, POV. La biografía sigue debajo en texto.
- Esta decisión **cierra el hueco ❻ por completo**: pieza POV provista por el autor el 2026-05-09. El rey de ajedrez del grid sigue resuelto con SVG en el mockup.

---

## 1. `/` — Home híbrida

**Concepto:** mapa orbital simbólico arriba (atmosférico, gancho visual) + estructura editorial clásica abajo (entrada de catálogo).

### 1.1 Hero / mapa orbital (parte superior, viewport ≥ 1)

**Tagline mono uppercase tracking 0.3em:**
> NOVELA NEGRA MALAGUITA

**Título principal (bicolor ámbar / blanco cálido):**
> **BOKE** NOIR

**Subtítulo serif (entrada al universo, una línea):**
> Una nueva forma de entender el crimen en la Costa del Sol.

**Frase secundaria (dos líneas, body):**
> Un universo compartido de historias interrelacionadas.
> La Costa del Sol como protagonista.

*(Las dos primeras frases vienen de Lovable `HeroPage.tsx:53,63` con la palabra "universo compartido" y "Costa del Sol" como anchors ámbar. Funcionan; mantener.)*

**Mapa orbital (interactivo, atmósfera):**
Núcleo central: **La Buganvilla** — la urbanización ficticia donde todo confluye. La villa de Ferdinand en RN; Ray la compra y reforma íntegramente en LPF para destruir el legado. Es **una pieza física del mundo, no un personaje**, y por eso enlaza el universo entero mejor que cualquier protagonista (el Detective queda fuera de LPF). Visualmente: silueta SVG de villa moderna mediterránea con ventanas iluminadas, piscina, palmera lateral. Hover lleva al manifiesto / a una sección de "El universo" en Fase 2.

Anillo medio (3 personajes con retrato, en triángulo equilátero estático): **Abigaíl** (compañera del Detective en RN+LSC), **Ray** y **Natalia** (protagonistas de LPF). El Detective tiene su tarjeta propia en el grid `/personajes` debajo, pero **no aparece en el orbital** — es coherente con su anonimato canónico y con que no es protagonista de LPF.

> *Nota de composición:* el orbital es 1 (lugar) + 3 (personas) + 3 (obras). El núcleo es paisaje; los satélites medianos son personas; los exteriores son libros. La asimetría queda: el lugar contiene a las personas, las personas escriben los libros.

Anillo exterior (3 obras, rotando lentamente con contrarrotación de los nodos para mantener orientación vertical): Las reglas de la noche · La Sota de Corazones · La Pequeña Fenicia.
Cada nodo del orbital lleva a la ruta correspondiente. La rotación se pausa al hover sobre cualquier nodo.
Hover sobre un nodo: bocadillo con miniatura (patrón portado de Lovable, ver INVENTARIO §5.1) — retrato + nombre + 1 línea para personajes; cover + año + frase gancho para novelas.

**Stats (opcional, fila bajo el mapa):**
> 3 novelas · 5 personajes · 1962-2030 · Marbella

*(El tramo "1962-2030" viene de la cronología canónica; el "1962" hace referencia al inicio de los flashbacks de LPF.)*

### 1.2 Sección editorial clásica (debajo del mapa)

Cuatro bloques verticales con `SectionHeader` (subtitle gold uppercase / título display / línea ámbar) — patrón reutilizado tal cual del MiniMax `SectionHeader.tsx`:

#### Bloque A — Manifiesto destilado
**Subtitle:** EL GÉNERO
**Título:** Boke Noir, en cuatro trazos
Cuatro tarjetas con el icono Lucide y un par de líneas (no las 6 secciones completas — eso es `/genero`):

1. **Sol y Sombra** — Crimen a 40 grados a la sombra. Málaga, Costa del Sol, lujo obsceno y chiringuitos. La oscuridad no viene de la falta de luz, sino de la falta de escrúpulos.
2. **La Risa Nerviosa** — Humor negro como mecanismo de supervivencia. Cuando la situación es tan absurda que solo queda reír.
3. **Tech-Noir Costumbrista** — Un híbrido mutante. Crimen clásico + IA, cripto, biohacking, realidad social española. *Black Mirror comiendo jamón.*
4. **Supervivientes, no Héroes** — Protagonistas amorales, vagos, hedonistas o rotos que hacen lo correcto por las razones equivocadas.

CTA al final del bloque: → Manifiesto completo (`/genero`).

*(Textos destilados cruzando MiniMax `Home.tsx:88-155` y Lovable `Index.tsx:23-90`. Los aforismos "lujo obsceno" y "Black Mirror comiendo jamón" vienen de Lovable, son los más afilados de las dos versiones.)*

#### Bloque B — Las novelas
**Subtitle:** BIBLIOTECA NOIR
**Título:** Las novelas
Tres covers en grid (3-up desktop, 1-up mobile). Cada cover muestra: portada en B/N → color al hover, título, año, frase gancho (italic ámbar), badge de estado (Publicada / Próximamente).
CTA: → Ver todas (`/novelas`).

#### Bloque C — Los personajes
**Subtitle:** EL ELENCO
**Título:** Quién habita Boke Noir
Cinco retratos circulares en fila horizontal con scroll suave si no caben. Cada uno: retrato + nombre + 1 línea de epígrafe.
CTA: → Conocerlos (`/personajes`).

#### Bloque D — Contacto
**Subtitle:** ENTRA EN LA RED
**Título:** Donde encontrarme
Texto breve invitando a seguir en Instagram. Botón → `/contacto` (que en Fase 1 redirige al perfil, sin formulario ni newsletter).

### 1.3 Footer

3 columnas (patrón MiniMax `Footer.tsx`):

- Columna 1: sello + 2 líneas de marca: *"Una nueva forma de entender el crimen en la Costa del Sol. Un estilo único. Un universo en expansión."*
- Columna 2: Navegación — Inicio / Manifiesto / Novelas / Personajes / Contacto.
- Columna 3: Síguenos — Instagram ([@urielmonteroseijas](https://www.instagram.com/urielmonteroseijas/)). Sin Twitter/X ni YouTube en Fase 1. Copyright Uriel Montero Seijas + año actual.

### 1.4 Modal del sello (clic sobre el sello en navbar)

Texto canónico cantado en MiniMax `Navbar.tsx:135-149` y Lovable `HeroSection.tsx:67-71`:

> **Si no tiene este sello, no es Boke Noir.**
>
> Pensé en escribir una novela negra con los elementos típicos del noir estadounidense, pero cinco páginas después comprendí que yo había nacido en Málaga, no en un suburbio de Chicago.
>
> Con *Las reglas de la noche* nació una forma de entender la novela negra más genuina, donde el sarcasmo y los giros imprevisibles se unían formando un estilo propio.

*(Confirmar como copia canónica. Aparece textualmente en MiniMax y, parafraseado, en Lovable. ❸ DECISIÓN HUMANA: validar autoría exacta de este texto antes de publicarlo.)*

---

## 2. `/genero` — Manifiesto del género

**Concepto:** una sola página, 6 slides paginadas con dropdown + arrows + dot indicators. **Adoptar el patrón `Home.tsx` de MiniMax tal cual** (estructura, dropdown, indicators), aplicando el bicolor ámbar/blanco a títulos.

### 2.1 Estructura

| # | Title (display) | Subtítulo | Body |
|---|---|---|---|
| 1 | **BOKE NOIR** | Novela Negra Malaguita | Una nueva forma de entender el crimen se ha asentado en la Costa del Sol. Tres novelas unidas por el mismo universo. Causa y efecto. Un único destino. |
| 2 | **SOL Y SOMBRA** | El Escenario | Crimen a 40 grados a la sombra. Es Málaga, es la Costa del Sol, es lujo obsceno y chiringuitos de playa. La oscuridad no viene de la falta de luz, sino de la falta de escrúpulos. **No es** Nordic Noir deprimente ni detectives con gabardina bajo la lluvia de Seattle. Aquí no llueve, aquí se suda. |
| 3 | **LA RISA NERVIOSA** | El Tono | Irreverencia cínica. El protagonista le roba el reloj de oro al criminal después de matarlo. Humor negro que nace de la tragedia, diálogos afilados y situaciones absurdas dentro de un drama real. **No es** parodia ni comedia absurda. La gente muere, sangra y sufre de verdad. |
| 4 | **TECH NOIR** | Géneros Cruzados | Un híbrido mutante. Estructura criminal clásica + ciencia ficción predictiva (IA, cripto, biohacking) y la realidad social española. *Black Mirror comiendo jamón.* **No es** novela policiaca de procedimiento ni ciencia ficción de naves espaciales. La tecnología es herramienta del crimen, no su protagonista. |
| 5 | **SUPERVIVIENTES** | Supervivientes, no Héroes | Protagonistas amorales, vagos, hedonistas o rotos que hacen lo correcto por las razones equivocadas (o viceversa). Ray Salazar te salvará la vida, pero te cobrará la gasolina del Ferrari. **No hay** héroes de una pieza, policías intachables ni villanos de opereta. Aquí no hay lecciones morales, solo consecuencias. |
| 6 | **METALITERATURA** | La Estructura | Un ecosistema vivo. El autor es un personaje, los negocios ficticios tienen webs reales, las tramas saltan del libro a internet. **No es** una novela cerrada que empieza en la página 1 y acaba en la 300. El Boke Noir no se lee; se habita. |

*(Cuerpo destilado de Lovable `Index.tsx` que tiene los textos más afilados — "le roba el reloj de oro", "Black Mirror comiendo jamón", "no se lee; se habita". Los headers bicolor SOL Y / SOMBRA, LA RISA / NERVIOSA vienen de MiniMax `Home.tsx:36-43`.)*

**Iconografía (Lucide):** BookOpen → Sun → Smile/Laugh → Cpu → Users → Layers (idéntico a MiniMax).

**Cierre de la página (debajo de los 6 slides, separado):**
Bloque tipo `Manifiesto.tsx:77-93` de MiniMax — sello centrado entre dos líneas ámbar + 4 declaraciones del autor en alternancia izquierda/derecha:

> No creo en las reglas — *me gusta romper hasta las mías.*
> No creo en héroes — *mis personajes son humanos y se equivocan como todos los demás.*
> No creo en villanos arquetípicos — *todos tenemos nuestros defectos.*
> No escribo para hacerme rico — *pero, si lo hago, cambiaré de opinión.*

*(Texto canónico tal cual en `_archivo/minimax-export/boke-noir/src/pages/Manifiesto.tsx:3-8`. Ya está pulido; copiar literal.)*

---

## 3. `/novelas` — Índice + 3 fichas

### 3.1 `/novelas` (índice)

Patrón **carrusel de novela actual** (MiniMax `ObrasBoke.tsx`): cover gigante a la izquierda, info a la derecha. Arrows prev/next con thumbnail-preview de la siguiente novela (efecto a portar de Lovable). Dot indicators abajo con preview completo.

**Cabecera de la página:**
> **BIBLIOTECA NOIR**
> Las novelas

**Eyebrow del slide actual:** `Novela {n} de la saga`.

### 3.2 `/novelas/reglas-de-la-noche`

| Campo | Valor |
|---|---|
| Título | **Las Reglas de la Noche** |
| Año | 2021 |
| Estado | Publicada |
| Eyebrow | Novela 1 de la saga |
| Frase gancho (blockquote ámbar) | *Si quieres seguir vivo, tendrás que romper todas tus reglas.* |
| Cover | `public/images/covers/noches-cover.jpg` ✓ en disco |
| Sinopsis (3 párrafos) | **❹ DECISIÓN HUMANA**: la sinopsis de MiniMax (`data/novelas.ts:27`) es decente como base pero el autor debe validar / reescribir. Propuesta provisional limpia de spoilers: *"Verano en Marbella. Un detective sin nombre lleva la doble vida del oficio: agencia tapadera, trabajos sucios para clientes con contactos, ron en la calle e infusiones en casa. Cuando descubre que han puesto precio a su cabeza, las reglas que se había impuesto para sobrevivir empiezan a estorbar. Una a una, tendrá que romperlas todas."* |
| Estructura del libro | Cada capítulo abre con un epígrafe-regla numerado: "REGLA NÚMERO 1: Nunca aceptes trabajos en los que puedan matarte, el dinero solo sirve cuando estás vivo". Mostrar el epígrafe de la Regla 1 como mood-quote en la ficha. |
| CTA primario | **Comprar en Amazon** (link externo). **❺ DECISIÓN HUMANA**: URL Amazon definitiva. |
| CTA secundario | (Opcional Fase 2) Leer extracto del cap. 1 — la app `ReaderModal` de MiniMax permite hacerlo. **No para MVP.** |

### 3.3 `/novelas/sota-de-corazones`

| Campo | Valor |
|---|---|
| Título | **La Sota de Corazones** |
| Año | 2021 (publicación; acción interna pendiente, ver INDICE de la novela) |
| Estado | Publicada |
| Eyebrow | Novela 2 de la saga |
| Frase gancho (blockquote ámbar) | *¿Por qué me pasan siempre estas cosas?* |
| Cover | `public/images/covers/sota-cover.jpg` ✓ en disco |
| Sinopsis | **❹ DECISIÓN HUMANA**. Propuesta provisional: *"El detective vuelve con dos casos imposibles. La presencia en la Costa del Sol de un asesino conocido como La Sota de Corazones lo arrastra a una partida en la que cada carta puede ser la última. La única certeza: las apariencias engañan más que nunca."* |
| CTA primario | **Comprar en Amazon** (URL **❺**). |

### 3.4 `/novelas/pequena-fenicia`

| Campo | Valor |
|---|---|
| Título | **La Pequeña Fenicia** |
| Año | 2026 (prevista) |
| Estado | **Próximamente** (badge ámbar) |
| Eyebrow | Novela 3 de la saga |
| Frase gancho (blockquote ámbar) | *Una nueva forma de entender el crimen.* — alternativa más larga: *El Pacto. La Traición. El Retorno.* (subtítulo canónico de la portada) |
| Cover | `public/images/covers/fenicia-cover.jpg` ✓ en disco |
| Protagonistas | **Ray Salazar** y **Natalia Clemente** (canon 2026-05-09). |
| Sinopsis | **❹ DECISIÓN HUMANA**. Propuesta provisional revisada, deliberadamente elíptica y centrada en los protagonistas correctos: *"Ray Salazar vuelve a la Costa del Sol después de veinte años en Nueva York. Le esperan una herencia que no pidió, una ciudad que ha cambiado más de lo que recordaba y la agente Natalia Clemente, que sabe cosas que él todavía no. La Pequeña Fenicia recorre el pasado oculto del universo Boke Noir hasta el presente que las dos novelas anteriores no podían explicar."* |
| CTA primario | **Avísame cuando salga** → suscripción a la newsletter (mismo formulario de `/contacto`). |
| CTA secundario | Ninguno. |

---

## 4. `/personajes` — Índice + 4 fichas breves

> **Cambio de cast 2026-05-09.** Cast del MVP reducido a los **cuatro protagonistas canónicos**: Detective + Abigaíl (RN, LSC) + Ray + Natalia (LPF). Bahía y Carmona, secundarios narrativos, salen de `/personajes` en Fase 1. Si más adelante se publican spinoffs (la cuarta novela centrada en Bahía es ya canon previsto en su ficha §6), se reincorporan con su propia ruta o agrupados bajo "El equipo".

### 4.1 `/personajes` (índice)

**Cabecera:**
> **EL ELENCO**
> Cuatro habitantes del universo

Grid asimétrico 4-up desktop / 2-up tablet / 1-up mobile. **Tres tarjetas con retrato + una "tarjeta sin rostro"** (la del Detective). Cada tarjeta:

- Retrato circular B/N → color al hover (Abigaíl, Ray, Natalia).
- Para el Detective: **silueta a contraluz / sin rasgos** o un **objeto canónico** en lugar del retrato (botella Havana Club 7 años, vaso con hielo y limón sobre una superficie nocturna, llaves del deportivo, tablero de ajedrez con la pieza Capablanca). Mantener forma circular para que el grid no se desordene.
- Nombre (display ámbar).
- Epígrafe de una línea (italic blanco cálido).
- Tag de novelas en las que aparece (chips finos ámbar).
- Hover: bocadillo con miniatura ampliada (patrón portado de Lovable). Para el Detective, el bocadillo amplía el objeto canónico, no muestra rostro.

**Orden propuesto (importancia narrativa decreciente):**
1. El Detective (sin rostro)
2. Abigaíl Pérez
3. Ray Salazar
4. Natalia Clemente

### 4.2 `/personajes/el-detective` — tratamiento POV (sin retrato)

| Campo | Contenido público (sin spoiler) |
|---|---|
| Slug | `el-detective` |
| Nombre mostrado | **El Detective** |
| Eyebrow | El protagonista que no tiene nombre |
| Icono en el grid `/personajes` | **Rey de ajedrez** (SVG ya implementado en el mockup) — referencia a su alias *Capablanca* en partidas online (RN cap. 02). Abstracto, simbólico, encaja en círculo. |
| Cabecera visual de la ficha individual | **Composición POV / cámara subjetiva**: **el despacho del Detective** (canon 2026-05-09). Diploma de la Academia de Policía colgado en la pared con el **nombre tapado a propósito por la lámpara de banquero** (statement canónico del anonimato), botella de Havana Club 7 años (literal del canon RN cap. 02), botas y pies sobre el escritorio, tablón de investigación con fotos / mapa / hilos rojos / expedientes en carpetas amarillas, móvil con mensajería, ambiente nocturno cálido. Pieza apaisada que ocupa la cabecera de `/personajes/el-detective`, sustituye al retrato de los demás personajes. **Disponible** — pendiente de guardar en `public/images/personajes/detective-despacho.jpg`. |
| Bio (3 líneas) | *Sargento de la UOE retirado. Detective privado en Marbella, distrito 9. De día conduce un coche discreto, de noche un deportivo rojo. Bebe ron Havana Club de 7 años. No le gusta el café — solo infusiones. Sigue diciéndose a sí mismo que tiene reglas.* |
| Datos clave (chips) | UOE · Sargento · Marbella · Capablanca (alias en ajedrez online) · Anonimato canónico |
| Aparece en | Las reglas de la noche · La Sota de Corazones · (La Pequeña Fenicia, secundario) |
| CTA "Saber más" | **(Fase 2)** → enlace al avatar futuro. En MVP: deshabilitado o placeholder *"Próximamente"*. **Nota canónica**: el Detective probablemente no tendrá orbital propio dado el anonimato — el avatar futuro puede ser una experiencia POV específica, no una "marca personal" tipo `abigail.bio`. |

### 4.3 `/personajes/abigail-perez`

| Campo | Contenido público |
|---|---|
| Slug | `abigail-perez` |
| Nombre mostrado | **Abigaíl Pérez** |
| Eyebrow | La hacker que decidió cambiar de bando |
| Retrato | Disponible — `public/images/personajes/abigail-perez.jpg` (registro estilizado cinematográfico, fondo neutro, blusa de lino). Ficha de casting canónica: rubia, ondulado media melena, ojos azules, piel clara con pecas sutiles, acento andaluz. |
| Bio (3 líneas) | *Veintisiete años en el verano de 2021. Secretaria del Detective en una agencia de Marbella que de fuera parece normal. Dentro: hacker. Aprendió sola. Se metió en líos por amor antes de los veinte. Salió de prisión y aceptó un trabajo legal. Le sigue ganando al ajedrez al jefe.* |
| Datos clave | Hacker · Marbella · Ex-presidiaria · Le llama "jefe" |
| Aparece en | Las reglas de la noche · La Sota de Corazones |
| CTA "Saber más" | Sí, real desde el MVP — vincula al **orbital `abigail.bio`** que el CLAUDE.md raíz menciona como avatar previsto. **❼**: confirmar si `abigail.bio` ya está activo o se enlaza a placeholder. |

> Nota interna: imagen oficial cinematográfica al MVP (la del fondo neutro). La imagen diegética (Abigaíl con gafas redondas + vestido étnico + sala de servidores con cartel "Ricardo 'Risky' Muguruza") se reserva para el orbital `abigail.bio`. Asignación 2026-05-09 según los dos registros canónicos.

### 4.4 `/personajes/ray-salazar`

| Campo | Contenido público |
|---|---|
| Slug | `ray-salazar` |
| Nombre mostrado | **Ray Salazar** |
| Eyebrow | El heredero que vino del otro lado del Atlántico |
| Retrato | Disponible — `public/images/personajes/ray-salazar.jpg` (registro estilizado cinematográfico). |
| Bio (3 líneas — canon de presentación pública dado por el autor 2026-05-09) | *Rey de las criptomonedas. Veinte años haciendo dinero en Nueva York. Nieto del empresario que se enriqueció en la Costa del Sol entre los sesenta y los setenta. Vuelve a casa.* |
| Datos clave (chips) | Criptomonedas · Nueva York · Costa del Sol · Heredero |
| Aparece en | La Pequeña Fenicia (en desarrollo) |
| CTA "Saber más" | → `ray.show` (orbital previsto). **❼b**: confirmar si el orbital ya está activo o se enlaza a placeholder. |

> Nota interna: la canonización completa del personaje (`03_PERSONAJES/Raimundo_Salazar.md`) cubre arcos de infancia y adolescencia que son **spoiler de LPF**. La presentación pública aquí es deliberadamente la **fachada visible del Ray adulto** que vuelve de Nueva York, alineada con la versión de "rey de las criptomonedas" que dará el orbital `ray.show`. Ningún dato de su trama oculta entra en la web del Core.
>
> La imagen diegética disponible (Ray en calle de Nueva York, camiseta verde con hoja de marihuana, reloj dorado, arma en mano) **se reserva para el orbital `ray.show`** — encaja con el registro hiperrealista canónico del CLAUDE.md raíz para "vida diegética" del personaje.

### 4.5 `/personajes/natalia-clemente`

| Campo | Contenido público |
|---|---|
| Slug | `natalia-clemente` |
| Nombre mostrado | **Natalia Clemente** |
| Eyebrow | La placa que vuelve a la Costa del Sol *(propuesta provisional, validar)*. |
| Retrato | Disponible — `public/images/personajes/natalia-clemente.jpg` (registro estilizado cinematográfico, uniforme PN, calle de centro histórico). |
| Bio (3 líneas — propuesta provisional 2026-05-09) | *"Agente de la Policía Nacional. Vuelve al territorio donde se cruzan los apellidos antiguos y el dinero nuevo. Sabe cosas que Ray todavía no."* Confirmado por el autor: profesión = Policía Nacional. **Pendiente del autor**: matices de personalidad, contexto familiar, motivo concreto del regreso. |
| Datos clave (chips) | Policía Nacional · Costa del Sol · Investigadora |
| Aparece en | La Pequeña Fenicia (en desarrollo) |
| CTA "Saber más" | → `natalia.show` (orbital previsto). **❼c**: confirmar si el orbital ya está activo o se enlaza a placeholder. |

> Nota interna: la imagen 1 (retrato oficial cinematográfico, uniforme Policía Nacional, calle de centro histórico) va al MVP de bokenoir.com. La imagen 2 (hiperrealista, apuntando arma en sala de servidores) es **contenido diegético** — material para el orbital `natalia.show` o piezas atmosféricas. Asignación 2026-05-09 según los dos registros canónicos del CLAUDE.md raíz.

---

## 5. `/contacto` — Redes (sin formulario en Fase 1)

> **Cambio de scope acordado 2026-05-09:** el autor descarta formulario de contacto y newsletter para Fase 1 — *"hasta tener una comunidad, no creo que sea necesario implementar un formulario de contacto."* La página queda reducida a un punto de encuentro simbólico: redes + texto. Cuando la comunidad lo pida, se reincorpora formulario y/o newsletter.

**Concepto:** una sola página vertical, sobria, con `SectionHeader` arriba y un único bloque debajo.

### 5.1 Cabecera

> **CONTACTO**
> Donde encontrarme

### 5.2 Bloque único — Instagram + texto

Texto breve, en primera persona del autor:

> Por ahora la conversación pasa por Instagram. Si quieres saber qué leo, qué escribo o cuándo sale el siguiente libro, ese es el sitio.

Bajo el texto, un único bloque grande con el logo de Instagram, el handle [@urielmonteroseijas](https://www.instagram.com/urielmonteroseijas/) y un CTA claro (*Seguir en Instagram* o similar).

**Nota técnica:** sin formulario ni newsletter en Fase 1, `/contacto` no requiere backend. Es página estática pura. **Cuando se reincorpore formulario y/o newsletter, retomar las opciones que estaban listadas (Resend, Formspree, Buttondown).**

### 5.3 Aviso legal mínimo

Sin formulario, el aviso legal extenso no es bloqueante. Se puede dejar para Fase 2 una página `/legal` plana con Aviso Legal + Política de Cookies (probablemente sin cookies si la web no las usa) + Política de Privacidad mínima.

**⓫ DECISIÓN HUMANA**: confirmar que `/legal` queda fuera del MVP de Fase 1.

---

## 6. Inventario consolidado de huecos / decisiones humanas

| # | Decisión | Bloqueante para implementar | Comentario |
|---|---|---|---|
| ❶ | Numeración de huecos | No | Mecánica del documento. |
| ❷ | Handles de redes (Instagram, Twitter/X, YouTube) | **Cerrada** (2026-05-09) | Solo Instagram en Fase 1: [@urielmonteroseijas](https://www.instagram.com/urielmonteroseijas/). Facebook descartado (cuenta sin uso). Twitter/X y YouTube fuera de Fase 1. |
| ❸ | Validar autoría exacta del texto del modal del sello | Sí (modal del sello) | Es texto que aparece en MiniMax y, parafraseado, en Lovable. Hay que confirmar que es texto del autor antes de fijarlo como copy. |
| ❹ | Sinopsis canónicas de las 3 novelas | Sí (`/novelas/*`) | Las propuestas de este documento son provisionales / destiladas de MiniMax. El autor escribe / valida. |
| ❺ | URLs Amazon de las novelas publicadas | **Cerrada** (2026-05-09) | URLs definitivas registradas en `src/content/novels/*.md` campo `amazonUrl`. *Las reglas de la noche* → `https://www.amazon.es/Las-reglas-noche-quieres-permanecer-ebook/dp/B0B2N6YTN3`. *La Sota de Corazones* → `https://www.amazon.es/Sota-Corazones-pasan-siempre-reglas-ebook/dp/B0B2N4GB79`. *La Pequeña Fenicia* mantiene `null` (no publicada). |
| ❺b | Portadas oficiales de las 3 novelas | **Cerrada** (2026-05-09) | Tres portadas canónicas en disco: `public/images/covers/noches-cover.jpg`, `sota-cover.jpg`, `fenicia-cover.jpg`. Encajan exactamente con la paleta validada (ámbar + sangre + negro cálido). El autor mencionó que las dos primeras serán reescritas para estandarizar estilo después de la reescritura de las novelas — anotado, **no bloquea Fase 1**. |
| ❻ | Material visual de los 4 personajes del MVP | **Cerrada** (2026-05-09) | **Cast del MVP**: Detective + Abigaíl + Ray + Natalia. **Tres retratos canónicos en disco**: `public/images/personajes/abigail-perez.jpg`, `ray-salazar.jpg`, `natalia-clemente.jpg`. **Detective**: rey de ajedrez SVG en el grid (símbolo abstracto = alias Capablanca) + pieza POV apaisada del **despacho** para la cabecera de la ficha individual (diploma con nombre tapado por la lámpara, Havana Club 7, pies sobre la mesa, tablón de investigación). El autor reseñó la pieza POV en este turno; pendiente de guardar como `detective-despacho.jpg`. |
| ❼ | ¿`abigail.bio` activo o placeholder? | No (afecta solo al CTA "Saber más" de Abigaíl) | Se puede deshabilitar el botón si el orbital aún no existe. |
| ❼b | ¿`ray.show` activo o placeholder? | No (afecta solo al CTA "Saber más" de Ray) | Mismo criterio que ❼. |
| ❼c | ¿`natalia.show` activo o placeholder? | No (afecta solo al CTA "Saber más" de Natalia) | Mismo criterio que ❼. |
| ❽ | Bio pública de Ray Salazar | **Cerrada** (2026-05-09) | Resuelta: cripto + Nueva York + nieto del empresario de los 60-70. Aplicada a §4.4. |
| ❽b | Bio pública de Natalia Clemente | **Parcialmente cerrada** (2026-05-09) | Profesión confirmada por el autor: **Agente de la Policía Nacional**. Bio provisional escrita en §4.5. Retrato oficial guardado en `public/images/personajes/natalia-clemente.jpg`. **Pendiente** del autor: matices de personalidad, contexto familiar, motivo concreto del regreso. No bloqueante para implementar el MVP. |
| ❾ | Backend del formulario de contacto | **Cerrada** (2026-05-09) | Sin formulario en Fase 1 — el autor lo descarta hasta tener comunidad. Cuando se retome: Resend / Formspree / mailto. |
| ❿ | Plataforma de newsletter | **Cerrada** (2026-05-09, implícita) | Misma lógica que ❾: sin newsletter en Fase 1. El CTA "Avísame cuando salga" de *La Pequeña Fenicia* (§3.4) **necesita un destino alternativo** — propuesta: Instagram (DM o post). Confirmar. |
| ⓫ | ¿Página `/legal` en Fase 1? | **Cerrada** | Fuera del MVP. Sin formulario ni newsletter el legal mínimo no es bloqueante. |
| ⓬ | Sello / logo definitivo | **Cerrada** (2026-05-09) | El sello vigente y el favicon son los que ya circulan en `_archivo/`. Usar `_archivo/minimax-export/boke-noir/public/images/sello.png` como referencia y copiarlo a `bokenoir-com/public/images/sello.png` cuando se inicialice el proyecto. |
| ⓭ | Stack técnico (Astro vs Next 15) | Sí (toda la implementación) | Heredado del INVENTARIO. Recomendación previa: Astro + islas React puntuales. |
| ⓮ | Tokens canónicos definitivos (paleta + tipografías cargadas) | **Cerrada** (2026-05-09) | Validados contra `mockup-genero.html`. Tipografías: Fraunces (display, eje SOFT) + IBM Plex Sans (body) + IBM Plex Mono (eyebrows). Paleta: negro cálido `#0a0807` + ámbar `#d9a24e` + rojo-sangre `#8b2238` + **verde mediterráneo `#2a8567` (definitivo)** + texto cálido `#e8e0d6`. Roles: ámbar=identidad/títulos, sangre=negación dramática, verde=términos vivos en cuerpo. La paleta MiniMax cyan/Oswald se reasigna a `urielmonteroseijas.com`. |

---

## 7. Mapa de reusos directos

Antes de tocar código, esta es la lista de **tomar literal** vs **adaptar** vs **construir**:

### Tomar literal (copy-paste con cambio de paleta y tipografía)

- Texto de los 6 slides del manifiesto (fusión MiniMax + frases de Lovable, ya consolidado en §2.1).
- Cuatro declaraciones del manifiesto al pie de `/genero` (MiniMax `Manifiesto.tsx:3-8`).
- Texto del modal del sello (MiniMax `Navbar.tsx:135-149`, sujeto a ❸).
- Frase gancho de cada novela (idéntica en MiniMax y Lovable, ya canon de marketing).
- Constantes biográficas canónicas del Detective (ron, infusiones, deportivo rojo, Sargento UOE, Capablanca, Marbella distrito 9) en su ficha — vienen del canon.
- Estructura `SectionHeader` de MiniMax como entrada de cada bloque.
- Footer de 3 columnas de MiniMax como esqueleto.

### Adaptar (estructura sí, copy nuevo o canon)

- `Home.tsx` de MiniMax como base del slide-deck de `/genero`, con copy de §2.1 de este documento.
- `ObrasBoke.tsx` de MiniMax como base del índice `/novelas`, con frases gancho canon.
- `NovelaBokeDetail.tsx` de MiniMax como base de las 3 fichas de novela.
- `Universo.tsx > ExpedientesCarousel` de MiniMax como inspiración para grid de personajes — pero con **4 fichas reales canónicas (Detective POV + Abigaíl + Ray + Natalia), no arquetipos genéricos**.

### Construir desde cero

- Mapa orbital de Home con núcleo POV (Detective sin rostro) + 3 satélites con retrato + 3 obras en órbita exterior. No existe en ninguna versión previa.
- Las 4 fichas individuales de personaje (`/personajes/[slug]`) — diseño nuevo, contenido canónico filtrado. Detective con tratamiento POV diferenciado del resto.
- `/contacto` — solo redes (Instagram), sin formulario ni newsletter en Fase 1.
- Modal del sello con animación (puede inspirarse en MiniMax `Navbar.tsx:104-153`).
- Bocadillos con miniatura sobre los nodos del mapa orbital (patrón Lovable, paleta nueva).
- Pieza POV única para la cabecera de `/personajes/el-detective` (composición sin rostro: mano + vaso + volante / objeto canónico).

---

**Fin de la pasada (revisión 2026-05-09).** Cuando confirmes los huecos numerados aún abiertos (❸❹❺❻❽b), podemos empezar a implementar la primera ruta — recomendación: arrancar por `/genero` porque tiene cero huecos bloqueantes (todo el copy está validado contra el mockup) y a continuación Home con el mapa orbital.
