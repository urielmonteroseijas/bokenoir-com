# INVENTARIO — bokenoir.com

Destilado de las dos versiones previas alojadas en `../_archivo/`. Documento de lectura única antes de empezar a construir el MVP definitivo. **Solo lectura sobre las exportaciones.**

> Nota canónica que recorre todo el documento: la estética comprometida del proyecto (CLAUDE.md raíz) es **Fraunces + IBM Plex Sans, ámbar y rojo-sangre seca sobre negro cálido, grano SVG, bokeh circles**. Ninguna de las dos versiones previas cumple esta paleta ni esta tipografía. Ambas tiran de **cyan neón + gold metálico + Oswald/Inter/Playfair**, que es el imaginario "cyber-noir andaluz / cinematic noir 2030" que se canonizó en las plantillas iniciales y que ahora hay que abandonar. Esto contamina prácticamente cualquier reaprovechamiento literal.

---

## 1. Resumen ejecutivo

**Lovable** es un Vite + React + shadcn/ui ambicioso (≈37 páginas organizadas en 7 secciones por un sistema de paginación tipo libro 3D con animación de page-turn, sonido, miniaturas en hover, parallax y partículas). Tiene **calidad técnica alta en efectos** (NoirParticles con seis tipos de partículas, transiciones 3D rotateY+blur+brightness, conic-gradient spinning border en el logo, HomeTimeline con guía neón animada por scroll) pero **sobrediseño y exceso funcional**: chatbot Supabase, panel de admin con TipTap, sistema de cuentas, modo lectura, AccentContext con conmutador cyan/purple, etc. Mucho de eso está fuera del MVP.

**MiniMax** es un Vite + React más **ordenado y elegante**: MPA limpio con rutas tradicionales, navbar glass fija sobria, dropdown menus con preview thumbnails bien hechos, manifiesto tipográfico potente, ficha de novela bien resuelta, timeline por décadas, ReaderModal propio con sidebar de capítulos. Aporta `film-grain` SVG (que sí es canónico) y un **content-structure-plan.md + design-specification.md + design-tokens.json** documentando tokens y patrones, algo que Lovable no tiene. Tiene Supabase + Auth integrado pero usado con menos invasión.

**Vista de pájaro:** ningún proyecto sirve para copiar-pegar. Lo que se puede destilar es:
- de **Lovable** → micro-efectos atmosféricos (partículas, vignette, scanlines, parallax orbs), patrón de transición de página, hover-thumbnail en flechas de navegación, overlay de grano, sello con animación;
- de **MiniMax** → la **jerarquía de información** (manifiesto declarativo, ficha de novela split cover/info, dropdown nav con preview), el `film-grain` SVG, los **textos largos** ya redactados (sinopsis, fragmentos de capítulo, glosario malaguita) y la documentación de tokens.

Ambas tienen **portadas de las novelas** reaprovechables. Ninguna tiene un retrato canónico de los cinco personajes del MVP (Detective, Bahía, Abigaíl, Carmona, Ray). MiniMax usa arquetipos genéricos (`char-boss.jpg`, `char-cop.jpg`, etc.) que **deben descartarse**: no son personajes de Boke Noir.

---

## 2. Inventario de Lovable

Ubicación: `../_archivo/lovable-export/`

### 2.1 Páginas y rutas

App Router con `react-router-dom@7` y un `NavigationContext` central que mapea **37 page IDs** repartidos en 7 secciones, donde cada `<section>/<slug>` es realmente una "página" dentro de un libro paginable.

Definido en [src/contexts/NavigationContext.tsx](../_archivo/lovable-export/src/contexts/NavigationContext.tsx):

| Sección | Path | Páginas |
|---|---|---|
| INICIO | `/` | hero, bn-quees, bn-nacimiento, universo-{origen,expansion,futuro}, genero-{novelanegra,caracteristicas,estilopropio}, estilo-{tono,tematica,personajes} (12 páginas) |
| OBRAS | `/obras` | intro + 3 novelas |
| HISTORIAS | `/historias` | intro + 3 novelas (extractos / read-alike) |
| AUTOR | `/autor` | intro + bio + otras-obras + cronología |
| UNIVERSO | `/universo` | historia + personajes + localizaciones + escenarios |
| CRONOGRAMA | `/cronograma` | intro + 1962, 1987, 2021, 2026, 2030 |
| BLOG | `/blog` | intro + declaracion + ia-blog |

Rutas estándar adicionales: `/episode/:id`, `/admin` (CRUD de novelas/capítulos/personajes vía Supabase + TipTap).

**Lectura crítica:** la sección INICIO está sobrecargada (12 páginas) — el manifiesto del género ocupa toda la sección como sub-submenu (universo + género + estilo + tono + temática + personajes). Para el MVP eso es ruido: el sitemap acordado es Home + /genero como página única.

### 2.2 Componentes

Componentes de aplicación en [src/components/](../_archivo/lovable-export/src/components/):

- **Header.tsx** — fija, backdrop-noir, nav centrada con submenús hover (NavItemWithGlobalNav) que abren popovers con icono + título + descripción + indicador de página actual. Línea inferior degradada gold central. Mobile menu con acordeón. Integra `ManifestoModal`.
- **BokeNoirLogo.tsx** — logo circular con: glow ring exterior animado, neon pulse ring, conic-gradient spinning border en hover, drop-shadow gold, escalado y rotación whileHover/whileTap.
- **BookLayout.tsx** — el componente más vistoso: paginación tipo libro con **transición 3D `rotateY` + `rotateX` + `z` + scale + blur + brightness**, perspective 1500px, parallax background (orbs gold/cyan que se desplazan con la página), ambient glow durante transición, `NavButton` con preview thumbnail al hacer hover (300ms delay), `PageIndicator` con thumbnail y label en hover (120ms delay), keyboard arrows + touch swipe + sonido de page-turn, lectura del parámetro `?page=` y sync URL.
- **GlobalBookLayout.tsx** — wrapper que usa NavigationContext para hidratar las 37 páginas en el BookLayout.
- **HeroSection.tsx** + **HeroPage.tsx** — dos versiones del hero. La de página (`HeroPage`) es la que se usa en el book-layout: tagline mono "NOVELA NEGRA MALAGUITA", H1 BOKE/NOIR (gradient gold + foreground), subtítulo, fila de 3 stats, botón "DESLIZA" con chevron animado, NoirParticles de fondo.
- **NoirParticles.tsx** — `framer-motion` puro, **120 partículas** repartidas en seis tipos: smoke (humo radial blur 8px ascendente desde abajo), rain (líneas finas verticales que caen), glow (pulsantes en `--primary`), ash (gris drift rotatorio), ember (chispas gold ascendentes con boxShadow), dust (oscilatorias muy sutiles). Opacidades muy bajas (0.015-0.4). Es el efecto atmosférico estrella.
- **HomeTimeline.tsx** — timeline vertical: barra guía iluminada por scroll (`useScroll` + `useTransform`), gradiente gold→primary, glow doble. Nodos pulsantes que muestran preview card con cover y sinopsis al hover.
- **Timeline.tsx** + **TimelineNav.tsx** — versiones secundarias del timeline con dialog de episodio.
- **NavItemWithSubmenu.tsx** — define `NAV_SUBMENUS` y `SCROLLABLE_SUBMENUS` para los popovers del header.
- **PageTransition.tsx** — fade + translateY tween cubic-bezier, para rutas que no usan BookLayout.
- **AnimatedRoutes.tsx** — wrapper que decide si se usa GlobalBookLayout (rutas dentro de las 7 secciones) o el sistema PageTransition + AnimatePresence estándar.
- **NoirChatbot.tsx** — chat flotante con dos temas (dark/light), AlertDialog para reset, persistencia localStorage, sonido de notificación, mensajes de "siesta", Supabase como backend. Fuera de scope MVP.
- **ManifestoModal / LegalModal / HelpModal / SupportAuthorModal** — modales de contenido auxiliar.
- **ReaderMode.tsx** y **components/reader/** (`InteractiveReader`, `CharacterCard`, `WikiPanel`, `ShareMenu`) — modo lectura editorial estilo claro tipográfico (`Merriweather`, fondo crema) sobre las novelas. Pesado.
- **components/admin/** (`ChapterManager`, `CharacterManager`, `NovelManager`, `RichTextEditor`) — CRUD con TipTap. Fuera de scope MVP.
- **components/ui/** — set completo de **49 primitivas shadcn/ui** (`accordion`, `dialog`, `command`, `tabs`, `tooltip`, `sonner`, etc.). Reaprovechables tal cual si se mantiene el stack React.
- **components/pages/** — 23 archivos `*Page.tsx` que son los contenidos individuales de cada slide del libro (HeroPage, ManifestoPage, NovelasPage, NovelPage, AutorBioPage, UniversoEscenariosPage…). Densidad editorial alta.

### 2.3 Sistema de diseño

**Paleta (conflictiva con canon).** En [src/index.css](../_archivo/lovable-export/src/index.css):

| Token | HSL | Uso |
|---|---|---|
| `--background` | `0 0% 2%` (#050505) | Fondo principal (negro casi puro, **frío** — el canon pide negro cálido) |
| `--foreground` | `0 0% 88%` (#E0E0E0) | Texto |
| `--card` | `0 0% 4%` | Tarjetas |
| `--gold` | `41 52% 56%` (#C8A158 aprox) | Títulos importantes — **el único color que coincide vagamente con el canon ámbar** |
| `--primary` (cyan) | `180 100% 50%` (#00FFFF) | **Acento cyan neón — directamente opuesto al canon** |
| `--primary` (purple) | `276 100% 50%` (#9D00FF) | Modo alternativo, mismo problema |
| `--destructive` | `0 72% 51%` (#DC2626 aprox) | Destructivo |
| `--reader-bg` | `55 33% 95%` | Fondo claro modo lectura |
| `--reader-accent` | `41 52% 40%` | Acento modo lectura |

`AccentContext` permite togglear entre `accent-cyan` y `accent-purple` aplicando una clase al `<html>`. **Toda esta lógica se descarta**: la paleta canónica no admite primario neón.

**Tipografía (también conflictiva).** Cargadas desde Google Fonts: `Inter` (400/500/600), `JetBrains Mono`, `Oswald 700`, `Playfair Display 600/700`. En [tailwind.config.ts](../_archivo/lovable-export/tailwind.config.ts):

```
display: 'Bebas Neue'   ← H1/H2 todo en mayúsculas tracking-wide
oswald:  'Oswald'        ← display alternativo
sans:    'Inter'         ← body
serif:   'Merriweather'  ← solo modo lectura
mono:    'Roboto Mono'   ← stats, taglines, tracking-widest
```

Resultado visual: títulos altos condensados estilo "póster de cine"; body neutral. **Nada de Fraunces ni IBM Plex Sans.** Cero del registro tipográfico canónico. Todo es reescritura.

**Espaciado y border-radius:** container max-width `1400px`, padding container `2rem`, `--radius: 0.5rem` (8px), bordes redondos discretos. Razonable, conservable como punto de partida.

**Iconografía:** `lucide-react` (`Sun`, `Cpu`, `BookOpen`, `Clock`, `MapPin`…). 100% reusable.

### 2.4 Efectos y animaciones

Aquí está el grueso del valor de Lovable:

- **3D book page-turn**: `rotateY ±35° + rotateX ±5° + z -200/-300 + scale + blur + brightness` con springs distintos para cada propiedad. Es la firma visual del proyecto.
- **NoirParticles**: 120 partículas de seis tipos en pantalla, opacidades bajas para que no compitan con el contenido.
- **Parallax background orbs**: tres `radial-gradient` blur-3xl que se desplazan con `currentPage * -30/-10` mediante spring.
- **Scanlines** (`.scanlines::after`): repeating-linear-gradient 2px alpha 0.03 que da textura televisual sutil.
- **Vignette radial**: capa final del hero con gradient elíptico al fondo.
- **Glow effects**: `glow-primary`, `glow-gold`, `glow-strong`, `glow-text`, `glow-text-gold`, `glow-pulse` keyframe (box-shadow oscilante).
- **Glitch text** (keyframes `glitch-text`, `glitch-shift-1`, `glitch-shift-2`): translate de 1-3px en eje x con opacidad parpadeante.
- **HomeTimeline scroll-driven**: `useScroll({offset: ['start end','end start']})` + `useTransform` mapea progreso a `height` de la barra iluminada.
- **NavButton hover thumbnail**: el botón circular se expande mostrando label y muestra una miniatura escalada (transform: scale(0.15) + width/height 666%) de la página de destino.
- **PageIndicator hover**: dots gold que crecen y muestran thumbnail-preview de cada página al hover (delay 120ms).
- **Page-turn sound**: hook `usePageTurnSound` reproduce un sonido distinto para next/prev.
- **Logo conic-gradient spin**: `background: conic-gradient(from 0deg, transparent, gold, transparent)` rotando 360° en hover.
- **Backdrop noir**: `backdrop-filter: blur(12px) saturate(180%)` + bg negro 0.7 — usado en header y popovers.
- **Sonido + swipe + keyboard arrows**: navegación accesible y multi-input.

### 2.5 Assets

En [src/assets/](../_archivo/lovable-export/src/assets/):

- **Logo:** `logo-bokenoir.png` — sello/logo principal (reaprovechable si funciona con paleta cálida).
- **Portadas (`covers/`):** `las-reglas-de-la-noche.jpg`, `la-sota-de-corazones.jpg`, `la-pequena-fenicia.jpg`, `siete-noches-en-el-castillo.jpg`, `la-bestia.jpg`, `el-origen-reunion.jpg`. **Las tres del MVP están aquí.**
- **Personajes (`characters/`):** solo `mario-salazar.jpg`, `teniente-coronel.jpg`. **Ninguno coincide con los cinco personajes del sitemap MVP** (Detective, Bahía, Abigaíl, Carmona, Ray). Se descartan.
- **Autor (`autor/`):** `uriel-montero.jpg`, `uriel-montero.png` — fuera de scope MVP (pertenece a urielmonteroseijas.com).
- **Galería (`gallery/`):** `hotel-terraza-60s.jpg`, `torremolinos-paseo-60s.jpg`, `torremolinos-playa-60s.jpg` — ambiente costa años 60. Posible material atmosférico para Home si encajan tonalmente.
- **Blog (`blog/`):** `ia-escribiendo.jpg`, `pereza-escritor.jpg` — fuera de scope MVP.
- **public/:** `blog-cerrado.png`, `placeholder.svg`, favicons.

**Stack técnico Lovable:** Vite 5 + React 18 + TypeScript + react-router-dom 7 + Tailwind 3 + tailwindcss-animate + tailwind-typography + 27 paquetes Radix + framer-motion 12 + tanstack/react-query + react-hook-form + zod + Supabase + TipTap (3.x con extensions image/link/highlight/placeholder/text-align) + sonner + cmdk + embla-carousel + recharts + dompurify + date-fns + vaul + lovable-tagger.

---

## 3. Inventario de MiniMax

Ubicación: `../_archivo/minimax-export/boke-noir/`

### 3.1 Páginas y rutas

App Router con `react-router-dom@6`. Rutas planas, sin paginación-libro:

| Ruta | Archivo | Función |
|---|---|---|
| `/` | [Home.tsx](../_archivo/minimax-export/boke-noir/src/pages/Home.tsx) | Manifiesto del género en 6 slides paginadas (dropdown + arrows + dot indicators) |
| `/login` | Login.tsx | Auth Supabase |
| `/auth/callback` | AuthCallback.tsx | Callback OAuth |
| `/obras` | ObrasBoke.tsx | Carrusel novelas saga principal |
| `/obras/otras` | ObrasOtras.tsx | Carrusel otras obras |
| `/obras/boke-noir/:slug` | NovelaBokeDetail.tsx | Ficha individual novela |
| `/obras/otras/:slug` | NovelaOtraDetail.tsx | Ficha individual obra externa |
| `/timeline` | Timeline.tsx | Cronograma 1960-2030 con selector de década, eventos desde Supabase |
| `/universo` | Universo.tsx | 4 secciones: Expedientes (personajes), Localizaciones, Glosario malaguita, Casos abiertos |
| `/autor` | Autor.tsx | Showrunner: currículum / especialidades / formación / objetivo |
| `/manifiesto` | Manifiesto.tsx | 4 declaraciones tipográficas grandes ("No creo en las reglas…") |
| `/miembros` | Miembros.tsx | Área autenticada |
| `/admin` | Admin.tsx | Panel CRUD |

**Lectura crítica:** está más cerca del MVP que Lovable en arquitectura (rutas planas), pero le falta `/genero` separado (su Home YA es el manifiesto del género), `/personajes` con fichas individuales, `/contacto`. Y le sobra `/login`, `/miembros`, `/admin`, `/timeline` (descartado en MVP), `/auth/callback`.

### 3.2 Componentes

En [src/components/](../_archivo/minimax-export/boke-noir/src/components/):

- **Navbar.tsx** — `<nav>` fija con `glass` (backdrop-blur-xl + bg-noir-surface/70 + border gold). Contiene el sello clicable que abre un **modal contando el origen del término "Boke Noir"** (texto "Si no tiene este sello, no es Boke Noir" + dos párrafos del manifiesto). Mobile: hamburguesa con menú colapsable. Estado activo en links con `link-nav.active` que aplica gradient-text cyan + underline animado.
- **Footer.tsx** — 3 columnas: marca + tagline, navegación, redes (Instagram/Twitter/Youtube), copyright.
- **ScrollToTop.tsx** — pequeño helper de routing que reposiciona el scroll en cada cambio de ruta.
- **SectionHeader.tsx** — patrón de cabecera de sección reutilizable: subtitle gold uppercase tracking 0.3em, título display blanco grande, línea cyan gradiente. Es **el patrón de jerarquía más limpio** de las dos versiones.
- **ReaderModal.tsx** — modal de lectura propio (no shadcn), con sidebar de capítulos colapsable, ajuste de tamaño de fuente +/-, paginación de páginas dentro de capítulo. Más simple que el InteractiveReader de Lovable, suficiente para MVP si se decidiera leer extractos.
- **ErrorBoundary.tsx** — boundary React clásico.

UI shadcn primitivas en [src/components/ui/](../_archivo/minimax-export/boke-noir/src/components/ui/) (no inspeccionadas todas, pero por dependencias en `package.json` está casi el mismo set que Lovable).

### 3.3 Sistema de diseño

**Paleta** (definida en [tailwind.config.js](../_archivo/minimax-export/boke-noir/tailwind.config.js) y documentada en [docs/design-specification.md](../_archivo/minimax-export/docs/design-specification.md)):

| Token | Hex | Uso |
|---|---|---|
| `noir-deep` | `#050505` | Fondo principal (OLED black, **frío** — no es el negro cálido del canon) |
| `noir-surface` | `#121212` | Tarjetas/secciones |
| `noir-overlay` | `rgba(5,5,5,0.8)` | Overlay |
| `cyan` | `#00F0FF` | Primario / interacción / links / glows — **conflicto canónico** |
| `cyan-dim` | `rgba(0,240,255,0.5)` | |
| `cyan-glow` | `rgba(0,240,255,0.3)` | |
| `gold` | `#D4AF37` | Identidad / títulos / logo — **el único token que se acerca al ámbar canónico** |
| `gold-dim` | `#AA8C2C` | |
| `gold-border` | `rgba(212,175,55,0.3)` | Borders sutiles |
| `text-main` | `#E0E0E0` | Body |
| `text-muted` | `#9CA3AF` | Meta |
| `error` | `#EF4444` | |
| `success` | `#10B981` | |

Regla declarada en docs: **Gold = identidad (títulos/logo), Cyan = interacción (links/botones/timeline)**. La regla en sí es buena (separación semántica), solo hay que sustituir cyan por **rojo-sangre seca** y validar que el gold se ajuste al **ámbar más cálido** del canon.

**Tipografía** (mismas Google Fonts que Lovable, tokens distintos):

```
display: 'Oswald, Impact, sans-serif'        ← H1 movie-poster
heading: 'Playfair Display, Georgia, serif'  ← H2 editorial
body:    'Inter, system-ui, sans-serif'      ← cuerpo
mono:    'JetBrains Mono'                    ← meta/tracking
```

Misma situación que Lovable: ninguna de estas familias coincide con Fraunces + IBM Plex Sans. Mismo descarte tipográfico.

**Espaciado:** `borderRadius DEFAULT = 4px` (más afilado que Lovable, alineado con la "decisión 4px" del design-specification.md). Container max 1440px / 1200px texto.

**Box-shadow:** `glow-cyan: 0 0 15px rgba(0,240,255,0.3)`, `glow-gold: 0 0 15px rgba(212,175,55,0.3)`, `glass: 0 8px 32px 0 rgba(0,0,0,0.37)` — patrón glass + glow estandarizado.

**Componentes utilitarios CSS** (`@layer components` en [index.css](../_archivo/minimax-export/boke-noir/src/index.css)):
- `.glass` — `bg-noir-surface/70 backdrop-blur-xl border border-gold-border`. Reutilizable conceptualmente con paleta nueva.
- `.btn-cyan`, `.btn-gold` — botones outline/solid con hover-glow.
- `.link-nav` con `::after` underline gradient cyan animado y estado `.active`.
- `.film-grain::before` — **overlay SVG de noise (turbulence fractalNoise baseFrequency 0.65) fijo cubriendo toda la pantalla con opacidad 0.03 y z-index 9999**. **Esto es el grano canónico y se reaprovecha tal cual.**

### 3.4 Efectos y animaciones

Más sobrios que Lovable:

- **Film grain SVG overlay** (canónico ✓) — el activo más valioso de MiniMax para destilar.
- **Glassmorphism** consistente en navbar y dropdowns (`backdrop-blur-xl + bg-noir-surface/70`).
- **Fade-in / slide-up** keyframes simples.
- **Glow cyan/gold** en botones (`box-shadow` 0 0 15px).
- **Gradient text underline** en nav-links (90deg cyan claro al medio, transparent en bordes), con `::after` line gradient.
- **Glow keyframe** que oscila box-shadow entre 5px y 20px (animación `glow 2s ease-in-out infinite alternate`).
- **Dropdown menu pattern** (Home, ObrasBoke): trigger glass con icono + título bicolor + chevron rotativo, panel con flecha CSS triangular `border-l/r/b` apuntando al trigger, lista de items con icono + título + subtítulo + dot pulsante en activo, footer con contador de páginas. **Es el patrón de navegación más legible y ordenado de las dos versiones.**
- **Hover-thumbnail en flechas prev/next**: card glass con cover en miniatura + título de la siguiente novela. Mismo patrón que Lovable pero más simple visualmente.
- **Bottom dot indicators** con thumbnail preview completo de la página al hover (similar a Lovable).
- **Manifiesto.tsx**: declaraciones que entran alternando `x: -50/+50` con `whileInView` (margin -100px), número decorativo `text-8xl text-gold/10` flotante, separador con sello centrado entre dos líneas gold.
- **Página NovelaBokeDetail**: cover entra desde la izquierda (`x: -30 → 0`), info desde la derecha (`x: +30 → 0` con delay 0.1).

Hay que decir que los efectos de MiniMax son **menos cinematográficos pero más editoriales**. Se nota la influencia del design-specification.md: "Cinematic feel" pero contenido.

### 3.5 Assets

En [public/images/](../_archivo/minimax-export/boke-noir/public/images/):

- **Sello:** `sello.png` — logo/sello canónico (igual que Lovable, reaprovechable).
- **Portadas:** `reglas-noche.jpg`, `sota-corazones.jpg`, `pequena-fenicia.jpg`, `siete-noches.jpg`, `la-bestia.jpg`. Las tres del MVP están aquí.
- **Personajes:** `char-protagonist.jpg`, `char-femme.jpg`, `char-boss.jpg`, `char-cop.jpg`, `char-thug.jpg`, `char-informant.jpg` — **arquetipos genéricos noir, no canónicos**. Ninguno corresponde a los cinco personajes del MVP. Se descartan.
- **Autor:** `autor.png` — fuera de scope MVP.

En [../_archivo/minimax-export/imgs/](../_archivo/minimax-export/imgs/) hay **25 imágenes stock noir clásico** (Bogart, Bad Lieutenant, Lucky Luciano, Capone, La Noire Cole Phelps, femme fatale, etc.). Son material de inspiración / mood-board, **no para uso en producción** (son de stock con riesgo de derechos y además son noir frío clásico, no mediterráneo).

En [../_archivo/minimax-export/user_input_files/](../_archivo/minimax-export/user_input_files/): originales de portadas y `Home.jpg`, `freepik__upload__17078.png`, `image.png`, `sello_boke_noir.png`, `favicon Boke Noir.png` — copia limpia de assets de marca.

**Documentación valiosa** en [../_archivo/minimax-export/docs/](../_archivo/minimax-export/docs/):
- [design-specification.md](../_archivo/minimax-export/docs/design-specification.md) — tokens, regla gold/cyan, especificación de hero, book card, timeline, navigation, tooltips malaguita, patrones responsivos, principios de animación. **Documento útil aunque la paleta esté desfasada.**
- [content-structure-plan.md](../_archivo/minimax-export/docs/content-structure-plan.md) — inventario de material, breakdown de páginas con tablas (sección, componente, fuente de datos, contenido a extraer, asset). **Plantilla mental útil.**
- `design-tokens.json` — tokens en formato consumible.

**Datos editoriales con valor real** en [src/data/novelas.ts](../_archivo/minimax-export/boke-noir/src/data/novelas.ts):
- Sinopsis completas de las tres novelas saga (incluyendo *La Pequeña Fenicia* en estado "desarrollo").
- **Fragmentos de capítulo** ya redactados (3 capítulos para *Las reglas de la noche*, 2 capítulos para *La Sota de Corazones*) — material de fragmento que el MVP puede usar directamente si se quiere mostrar primer capítulo en la ficha de novela.

**Stack técnico MiniMax:** Vite 6 + React 18 + TypeScript + react-router-dom 6 + Tailwind 3 + tailwindcss-animate + 24 paquetes Radix + framer-motion 12 + Supabase + sonner + cmdk + embla + recharts + react-hook-form + zod + date-fns + vaul. Casi el mismo perfil que Lovable, sin TipTap ni Tanstack Query (más ligero).

---

## 4. Mapeo contra el MVP

### 4.1 Tabla de cobertura por ruta

| Ruta MVP | ¿Existe en Lovable? | ¿Existe en MiniMax? | Comentario |
|---|---|---|---|
| `/` (Home híbrida — mapa orbital arriba + estructura editorial abajo) | Parcial: `HeroPage` + `HomeTimeline` (timeline vertical scroll-driven) | Parcial: `Home.tsx` es el manifiesto del género en slides, no un mapa orbital | **Construir desde cero**. Ni el book-layout de Lovable ni el slide-deck de MiniMax encajan con "mapa orbital simbólico arriba + estructura editorial clásica abajo". Se puede destilar `NoirParticles` (atmósfera), `glow-pulse` (hover de orbitales) y `SectionHeader` (jerarquía editorial). |
| `/genero` (Manifiesto Boke Noir) | Sí: 5 `ManifestoPage` dentro del book-layout | Sí: `Home.tsx` con 6 slides paginadas | **MiniMax gana**: su versión es una sola página coherente con dropdown + arrows + indicators y textos bicolor gold/white pulidos. Destilar la estructura de slides + textos de manifiesto. |
| `/novelas` (índice) | No directo (hay `NovelasPage` slide pero sin índice como ruta independiente). | Sí: `ObrasBoke.tsx` (carrusel novela actual con cover gigante + arrows + indicators con thumbnails) | **MiniMax gana**. La ficha de carrusel con cover destacada + frase gancho + estado (Publicada / Próximamente) + CTA "VER DETALLES" es exportable casi tal cual. |
| `/novelas/reglas-de-la-noche` | Sí: `NovelPage.tsx` dentro book-layout | Sí: `NovelaBokeDetail.tsx` con breadcrumb + cover split + sinopsis + ReaderModal | **MiniMax gana** en jerarquía: split layout cover/info, breadcrumb, frase gancho como blockquote cyan. Textos editoriales (sinopsis + fragmentos) ya están en `data/novelas.ts`. Para MVP, sustituir botón "Leer Extracto" por enlace Amazon. |
| `/novelas/sota-de-corazones` | Sí | Sí | Igual que arriba. Sinopsis y fragmento ya redactados. |
| `/novelas/pequena-fenicia` | Sí | Sí | Igual. Estado "desarrollo / Próximamente" ya gestionado en MiniMax. |
| `/personajes` (índice + 5 fichas: Detective, Bahía, Abigaíl, Carmona, Ray) | Parcial: `UniversoPersonajesPage.tsx` muestra arquetipos | Parcial: `Universo.tsx > Expedientes` muestra arquetipos en tres grupos | **Construir desde cero**. Ninguna de las dos tiene fichas reales de los cinco personajes canónicos. Las imágenes existentes (`mario-salazar.jpg`, `char-boss.jpg`, etc.) **se descartan** porque no son canon. Se puede reaprovechar el patrón de "card con retrato + bio breve + tags de novelas" de MiniMax. |
| `/personajes/[slug]` | Implícito (slide del libro) | Implícito (no son rutas reales) | **Construir desde cero**. Ficha breve: retrato + 3 líneas + datos clave + CTA "Saber más" hacia avatar futuro. |
| `/contacto` | No existe | No existe (hay `Login` y `Miembros` pero eso es auth) | **Construir desde cero**. Formulario + redes (Footer de MiniMax tiene Instagram/Twitter/Youtube como referencia visual) + suscripción newsletter. |

### 4.2 Resumen del mapeo

- **Reaprovechable casi tal cual (textos + estructura):** `/genero` (MiniMax), `/novelas` índice (MiniMax), las tres páginas de detalle de novela (MiniMax + textos en `data/novelas.ts`).
- **Reaprovechable como mood / efectos:** Lovable para `/` (NoirParticles, glow-pulse, parallax orbs), MiniMax para `/genero` (slide pattern + bicolor gold/white).
- **Cero reaprovechamiento:** `/personajes`, `/personajes/[slug]`, `/contacto`. Hay que construirlos enteros.
- **Decisión técnica derivada:** ninguna ruta del MVP necesita Supabase, autenticación, ni TipTap, ni admin panel. Todo el backend de ambas versiones se descarta en Fase 1.

---

## 5. Recomendaciones de destilado

### 5.1 De Lovable, conservar

**Efectos atmosféricos** (son su valor real):
- `NoirParticles` (las seis subclases, especialmente smoke + ember + dust). Mantener concepto, recolorear partículas a `gold` y `crimson` warm en lugar de `--primary` cyan. Considerar rebajar de 120 a ~60 partículas en Home si causa coste de performance.
- `scanlines` repeating-linear-gradient.
- Vignette radial al fondo del hero.
- Parallax background orbs (radial-gradient blur) — útiles para Home, recolorear a ámbar + sangre.
- `glow-text`, `glow-text-gold`, `glow-pulse` — utility classes; recolorear y mantener.
- Animación del logo: outer glow ring + neon pulse + conic-gradient spinning border en hover. Es bonita, queda con paleta cálida.

**Patrones de UI:**
- Hover-thumbnail en flechas prev/next con preview escalado de la siguiente página. Usar para `/novelas` (mostrar siguiente novela) y `/personajes` (mostrar siguiente ficha).
- Page indicator con dot que crece a "pill" al estar activo (`bg-gold w-6 shadow [glow]`).
- Sonido de page-turn opcional con toggle visible. Útil si se mantiene paginación.

**Componentes shadcn/ui** (49 primitivas) — copiables tal cual si el stack final es React. Si el stack es Astro hay que evaluar uno a uno o pasar a otro sistema.

### 5.2 De MiniMax, conservar

**Decisiones de jerarquía y elegancia:**
- `SectionHeader` con (subtitle uppercase gold tracking 0.3em → title display grande → línea horizontal degradada). Es el patrón de "entrada de sección editorial" más limpio. Adoptar como estándar.
- Bicolor headings (gold + white) por palabras: aplicar al H1 BOKE/NOIR y a las secciones de manifiesto.
- Manifiesto tipográfico de 4 declaraciones con número decorativo `text-8xl text-gold/10` flotante y línea decorativa horizontal entre cada bloque. Patrón directamente exportable a `/genero`.
- Estructura de ficha de novela (split cover/info, breadcrumb, blockquote cyan→reemplazar por blockquote sangre). Textos ya en `data/novelas.ts` listos para portar.
- Dropdown menu pattern del Home (trigger glass + flecha CSS + lista con icono + estado activo + footer-contador). Posible base para un selector de personaje/novela en el menú principal.
- `link-nav` con underline gradient + hover gradient-text.

**CSS canónico:**
- **`film-grain::before` SVG turbulence** — adoptar literalmente. Es el grano del canon.
- `.glass` utility (`bg-noir-surface/70 backdrop-blur-xl border border-gold-border`) — adoptar concepto, redefinir border a `gold-cálido-border`.

**Contenido editorial:**
- Sinopsis de las tres novelas en `data/novelas.ts` — listo para usar.
- Fragmentos de capítulo (3 cap. *Reglas de la noche*, 2 cap. *Sota de Corazones*) — útiles si se decide mostrar muestra de prosa en la ficha.
- Texto del modal del sello ("Si no tiene este sello, no es Boke Noir" + dos párrafos del origen del término) — copiable tal cual a Home o a Manifiesto.
- Glosario malaguita (`Universo.tsx > GLOSSARY`) — perita, merdellón, boquerón, estar pirao. Útil cuando aparezca el avatar Abigaíl o como easter-egg en personajes.

**Documentación:** los tres archivos en `docs/` (design-specification.md, content-structure-plan.md, design-tokens.json) son una **base útil para escribir un design.md propio del MVP** sustituyendo paleta y tipografías canónicas.

### 5.3 Construir nuevo

- **Home híbrida**: mapa orbital simbólico arriba (los cinco personajes como nodos en órbita en torno a un núcleo "Boke Noir", con líneas que conectan a las tres novelas) + estructura editorial clásica abajo (manifiesto resumido, novelas destacadas, CTA contacto). Ninguna versión previa lo aborda.
- **Index de personajes** (`/personajes`): grid 5-up con retrato + nombre + 1 línea.
- **Ficha personaje** (`/personajes/[slug]`): retrato grande + nombre + 3 líneas de bio + bloque de datos clave + CTA "Saber más" deshabilitado/condicional al avatar.
- **`/contacto`**: form básico (nombre, email, mensaje, honeypot) + redes (Instagram, Twitter/X, YouTube si procede) + suscripción a newsletter (decisión pendiente: ¿Buttondown? ¿Mailchimp? ¿Resend audiences?).
- **Identidad tipográfica nueva**: cargar Fraunces (display) + IBM Plex Sans (body). Reescribir tokens de Tailwind. Reescribir todos los `font-display`, `font-heading`, `font-sans`, `font-mono` consecuentemente (mono puede mantenerse JetBrains o cambiarse a IBM Plex Mono para consistencia).
- **Paleta cálida nueva**: redefinir tokens. Propuesta inicial a validar:
  - `bg-deep`: negro cálido `#0A0807` (no `#050505` frío)
  - `bg-surface`: `#15110F`
  - `gold` ámbar más cálido: `#D9A24E` o similar (subir tono naranja respecto a `#D4AF37`)
  - `crimson` (rojo-sangre seca, sustituye a cyan): `#7A1F2B` o `#8B2238` — desaturado, no neón
  - `text-main`: `#E8E0D6` (off-white cálido)
  - `text-muted`: `#9A8E7E`

### 5.4 Descartes argumentados

**De Lovable se descarta:**
- Toda la paleta cyan/purple (`AccentContext` completo, modo `accent-purple`, `--primary 180`/`276 100% 50%`). Conflicto frontal con canon.
- Las tipografías Bebas Neue / Oswald / Inter / Merriweather / Roboto Mono. Sustituir por Fraunces + IBM Plex Sans.
- El sistema de book-layout 37-páginas con 7 secciones y NavigationContext. **Demasiado complejo para el sitemap MVP** (5 rutas top-level). Es posible que el efecto 3D de page-turn se pueda reusar en `/genero` o en una ruta puntual, pero no como esqueleto de toda la web.
- `NoirChatbot` + `NoirChatbot.tsx` completo + todo el directorio `components/admin/` + `RichTextEditor` (TipTap). Fuera de scope MVP.
- `ReaderMode` / `InteractiveReader` / `WikiPanel` / `CharacterCard` (modo lectura). Fuera de scope (las novelas se enlazan a Amazon).
- `AccentContext`, `pages/AdminPage.tsx`, `pages/EpisodePage.tsx`, `pages/BlogPage.tsx`, `pages/CronogramaPage.tsx`. Sin sitio en el MVP.
- `lovable-tagger` y todo el setup específico de Lovable.

**De MiniMax se descarta:**
- Misma paleta `cyan #00F0FF` y mismas tipografías. Mismo argumento canónico.
- Auth flow completo: `Login.tsx`, `AuthCallback.tsx`, `Miembros.tsx`, `AuthContext`, las dependencias Supabase para usuario. MVP sin gating progresivo.
- `Admin.tsx`. Fuera de scope MVP.
- `Timeline.tsx` con selector de décadas y eventos Supabase. La cronología no entra en el MVP.
- Todas las imágenes `char-*.jpg`, `mario-salazar.jpg`, `teniente-coronel.jpg`. **No son canon** (arquetipos genéricos / personajes no MVP).
- Todas las imágenes en `_archivo/minimax-export/imgs/` (stock noir clásico). Riesgo de derechos + estética noir frío clásica.
- `ObrasOtras.tsx` y `NovelaOtraDetail.tsx` (Siete noches en el castillo, La Bestia). Pertenecen a urielmonteroseijas.com como "otras obras del autor".

**Si las dos versiones coinciden:** el patrón de **dot indicators con thumbnail-preview en hover** está mejor en **Lovable** (transformación CSS scale 0.15 + 666% width/height da una réplica más fiel del slide). El patrón de **dropdown nav con preview** está mejor en **MiniMax** (más limpio, menos ornamentado, flecha CSS en lugar de scale-3D). Ambos mantienen el reparto de roles **gold = identidad / acento-color = interacción**, regla que **se conserva** sustituyendo cyan por crimson.

---

## 6. Riesgos y dudas

1. **Estética canónica vs. inventario disponible.** La advertencia más fuerte de este inventario: ni una sola imagen renderizada de las dos versiones está calibrada en paleta canónica. Cualquier captura previa que se use como referencia visual está en cyan-frío, no en ámbar-cálido. **Decisión humana:** ¿se asume que la migración tipográfica + cromática es trabajo de "rebuild" (no de "destilar")? ¿O hay un activo visual canónico (Figma, mood-board) que no he visto en `_archivo/`?

2. **Stack final no decidido.** El CLAUDE.md sugiere Next.js cuando se haga la migración, pero también permite empezar HTML estático. La memoria de proyecto registra una preferencia por **Astro** (módulo/sección/slide). El MVP puede salir bien con Astro + islas React puntuales, lo que **simplifica el destilado** (no se importan los 49 shadcn/ui de golpe, solo los que se necesitan). **Decisión humana:** ¿Astro + componentes Astro nativos + islas React solo donde haya animación Framer Motion (NoirParticles, manifiesto, etc.)? ¿O Next 15 App Router?

3. **Retratos de personajes inexistentes.** El sitemap MVP exige 5 fichas (Detective, Bahía, Abigaíl, Carmona, Ray). Ninguna versión tiene retratos canónicos. **Bloqueante para `/personajes`.** ¿Se generan con Mystic / Atlas? ¿Se reusan retratos del canon en `00_UNIVERSO/03_PERSONAJES/`? Hay que verificar antes de que ese trabajo pare la página.

4. **Logo / sello.** Hay tres versiones distintas: `logo-bokenoir.png` (Lovable), `sello.png` (MiniMax), `sello_boke_noir.png` (user_input_files MiniMax). **Decisión humana:** ¿cuál es el sello canónico vigente? Probable que sea el de MiniMax/`sello.png`, pero conviene confirmar.

5. **Newsletter en `/contacto`.** No hay implementación previa de la suscripción. **Decisión humana:** plataforma (Buttondown / Resend Audiences / Mailchimp / sin newsletter en MVP).

6. **¿Mantener la animación 3D de page-turn de Lovable en alguna parte?** Es la pieza más cinematográfica que tienen las dos versiones, pero choca con la arquitectura "5 rutas + ficha-detalle". Posible uso: dentro de `/genero` (manifiesto en slides paginables) heredando el patrón de MiniMax pero con la transición 3D rotateY+blur+brightness de Lovable. **Decisión humana:** ¿es interés artístico mantener algún rincón "libro físico" o se prioriza el flujo editorial limpio?

7. **Textos editoriales y autoría.** `data/novelas.ts` de MiniMax tiene **fragmentos de capítulo** redactados. **Pregunta:** ¿son texto canónico del autor o texto generado/de marcador de Lovable/MiniMax? Si es generado, descartar y usar fragmento real del libro. Si es del autor pero está sin firmar, validar antes de publicar.

8. **`HomeTimeline` (Lovable) y `Timeline` (MiniMax) están fuera del MVP, pero tienen valor visual.** ¿Conservar el patrón de "guía neón animada por scroll" (Lovable) en cartera para Fase 2 cuando se integre cronograma? Mantener `episodes.ts` y `CronogramaPage.tsx` como referencia muerta en `_archivo/` me parece suficiente — no copiar a `bokenoir-com/`.

9. **El bloque "Si no tiene este sello, no es Boke Noir" + manifiesto del origen** aparece en ambas versiones (Lovable HeroSection línea 67, MiniMax Navbar líneas 135-149). Es un mantra que el autor probablemente quiere conservar. **Decisión humana:** ¿dónde colocarlo en el MVP — en Home, en `/genero`, como modal del sello?

---

**Fin del inventario.** Listo para revisión humana antes de cualquier decisión de implementación.
