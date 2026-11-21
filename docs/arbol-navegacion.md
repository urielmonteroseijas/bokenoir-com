# Árbol de navegación de Boke Noir

Inventario de rutas, destinos y ventanas de la versión local. Las rutas de lectura y los paneles no se cuentan como páginas independientes si se abren sobre el sitio.

## Entrada y menú global

```text
Inicio · logo → /
├── Presente → /#presente
├── Episodios → /#episodios
├── Expedientes → /expedientes
├── El universo → diálogo informativo (sin cambiar de página)
│   ├── Entrar en el presente → /#presente
│   └── Explorar la cronología → /expedientes
├── Retrato de Eva → /filtraciones/la-mirada-de-eva
├── Contacto → /contacto
└── Acceso al archivo → diálogo de acceso
    ├── Visitante: Entrar o crear cuenta → /acceso
    └── Usuario con sesión: Tu archivo → /archivo
        ├── Lecturas → /archivo/lecturas
        └── Administración (solo administradores) → /admin
```

Los enlaces Presente y Episodios apuntan a secciones de Inicio y funcionan también desde otras páginas. En móvil el menú se despliega; no añade destinos distintos. El pie agrupa Navegación, Proyecto y servicios.

## Inicio `/`

```text
Inicio
├── Hero
│   ├── Entrar en el presente → #presente
│   └── Explorar el pasado → /expedientes#expedientes-top
├── Eva te recibe
│   └── Entrar en La mirada de Eva → /filtraciones/la-mirada-de-eva
├── Presente · novelas #presente
│   ├── Las Reglas de la Noche → /filtraciones/las-reglas-de-la-noche
│   │   └── Leer muestra → ShowReader emergente
│   ├── La Sota de Corazones → /filtraciones/la-sota-de-corazones
│   │   └── Leer muestra → ShowReader emergente
│   └── La Pequeña Fenicia · en desarrollo → /filtraciones/la-pequena-fenicia
├── Episodios #episodios
│   ├── El pacto · 1962 → ShowReader emergente
│   │   └── Contexto · La Tormenta Perfecta → /expedientes#contexto-la-tormenta-perfecta (panel documental)
│   ├── Jet Set → ShowReader emergente
│   ├── La Ciudad de la Libertad → ShowReader emergente
│   ├── La Costa Nostra → ShowReader emergente
│   ├── La Gran Fenicia → ShowReader emergente
│   ├── La Tormenta Perfecta → ShowReader emergente
│   ├── La Transición → ShowReader emergente
│   ├── Perestroika → ShowReader emergente
│   └── Consulta la cronología → /expedientes
└── Cierre y pie
    ├── Contacto → /contacto
    ├── Dejar una hipótesis → /archivo#hipotesis (requiere sesión)
    └── Instagram externo → @urielmonteroseijas
```

Las páginas de presentación de las novelas conservan sinopsis, portada, estado editorial, conexiones y datos editoriales disponibles. Las muestras están etiquetadas como muestras; «La Pequeña Fenicia» no ofrece lector de muestra desde Inicio mientras está en desarrollo.

## Visor común

```text
ShowReader (diálogo emergente, no URL)
├── Muestras de Las Reglas de la Noche y La Sota de Corazones
├── El pacto
└── Episodios públicos: Jet Set, La Ciudad de la Libertad, La Costa Nostra,
    La Gran Fenicia, La Tormenta Perfecta, La Transición y Perestroika
```

Todas las entradas de una misma pieza abren el mismo visor, de Inicio, Expedientes o desde la presentación de una novela. Ofrece título y fecha narrativa, texto desplazable, tamaño de letra, cierre y navegación de escenas cuando aplica. Al cerrarlo se vuelve al elemento que lo abrió. Los medios solo aparecen cuando hay un recurso disponible.

## Expedientes `/expedientes`

La página ordena la cronología por épocas y ofrece saltos internos. El título de un expediente con relato abre el ShowReader; «Contexto» y las anclas `#contexto-[slug]` abren su panel documental sin sacar al visitante de la cronología. Las anclas `#exp-[slug]` abren el relato en el visor; las páginas completas de los expedientes se mantienen como destinos secundarios.

```text
Expedientes
├── Años 60 #era-1960
│   ├── La Tormenta Perfecta · 1959–1962 → ShowReader / contexto
│   ├── El pacto · diciembre de 1962 → ShowReader compartido
│   │   └── Contexto → panel `#contexto-el-pacto`; página secundaria /expedientes/el-pacto
│   └── La Ciudad de la Libertad · 1963 → ShowReader
├── Años 70 #era-1970
│   ├── La Costa Nostra → ShowReader / contexto
│   └── La Transición → ShowReader / contexto
├── Años 80 #era-1980
│   └── Jet Set → ShowReader / contexto
├── Años 90 #era-1990
│   ├── Perestroika → ShowReader / contexto
│   └── Un suceso en el entorno Salazar → clasificado, sin página pública
├── Años 00 #era-2000
│   └── Una finca del interior → clasificado, sin página pública
├── Años 10 #era-2010
│   └── Los años ocultos → clasificado, sin página pública
└── Años 20 #era-2020
    ├── La Gran Fenicia → ShowReader / contexto
    ├── Canaan Investments: El origen del dinero viejo → panel / expediente
    └── No aceptes trabajos en los que puedan matarte → panel / expediente
```

Los registros clasificados conservan su comprobación de nivel de acceso en servidor. No tienen una página pública ni contenido privado expuesto en el HTML de la cronología.

## Novelas y filtraciones

```text
Novelas / índice legado → /filtraciones
├── Las Reglas de la Noche → /filtraciones/las-reglas-de-la-noche
│   ├── Muestra → ShowReader
│   └── Cómic → /filtraciones/las-reglas-de-la-noche/comic
├── La Sota de Corazones → /filtraciones/la-sota-de-corazones
│   ├── Muestra → ShowReader
│   └── Cómic → /filtraciones/la-sota-de-corazones/comic
└── La Pequeña Fenicia · en desarrollo → /filtraciones/la-pequena-fenicia
    └── Cómic → /filtraciones/la-pequena-fenicia/comic
```

## Personajes `/fichas`

```text
Personajes
├── Eva Hernández → /fichas/eva-hernandez
│   ├── Portada personal
│   ├── Nota fijada → programa /filtraciones/la-mirada-de-eva
│   └── Eva dentro de la historia → La Sota de Corazones
├── Abigaíl Pérez → /fichas/abigail-perez
├── El Detective → /fichas/el-detective
├── Natalia Clemente → /fichas/natalia-clemente
└── Ray Salazar → /fichas/ray-salazar
```

El retrato de Eva en la cabecera va directamente a su programa. La página personal de Eva se enlaza desde el programa; perfil y programa son destinos separados.

## Programa «La mirada de Eva» `/filtraciones/la-mirada-de-eva`

```text
La mirada de Eva
├── Boke Noir → /filtraciones/la-mirada-de-eva/boke-noir
├── Reseñas → /filtraciones/la-mirada-de-eva/resenas
│   ├── La Sota de Corazones → /filtraciones/la-mirada-de-eva/resenas/la-sota-de-corazones
│   ├── Las Reglas de la Noche → /filtraciones/la-mirada-de-eva/resenas/las-reglas-de-la-noche
│   └── La Pequeña Fenicia → /filtraciones/la-mirada-de-eva/resenas/la-pequena-fenicia
├── Noticias → /filtraciones/la-mirada-de-eva/noticias
│   ├── Disparos en un descampado junto al puerto
│   ├── El archivo tiene anfitriona
│   ├── El Rey de las Criptos compra en la Costa del Sol
│   └── Primera reseña: La Sota de Corazones
├── Entrevistas → sección «En preparación», sin destino vacío
└── Sobre el programa → #sobre-el-programa
```

Los cuatro artículos bajo Noticias tienen páginas propias bajo `/filtraciones/la-mirada-de-eva/noticias/` con los slugs `disparos-junto-al-puerto`, `eva-anfitriona-portal`, `ray-salazar-villa-costa-del-sol` y `resena-la-sota-de-corazones`.

## Canales narrativos y lectores especiales

```text
Abigaíl, Detective & Hacker → /abigail
├── Episodio 1 → /abigail-ep01
└── Muestra de diálogo → /abigail-muestra
Contramarea → /contramarea
Lector interactivo independiente → /lector
```

Estos formatos conservan sus experiencias y rutas existentes; no se fuerzan dentro del lector de texto.

## Cuenta, proyecto y administración

```text
Contacto → /contacto
Manifiesto → /genero
Privacidad → /privacidad
Acceso / alta → /acceso
├── Callback de autenticación → /auth/callback
└── Tu archivo (requiere sesión) → /archivo
    ├── Actividad e hipótesis → /archivo#hipotesis
    ├── Lecturas → /archivo/lecturas
    ├── Ajustes de cuenta y cierre de sesión
    └── Administración (solo administradores) → /admin
        ├── Usuarios
        ├── Invitaciones
        ├── Hipótesis
        └── Visibilidad de contenido
```

## Endpoints técnicos

No son páginas de navegación:

```text
/api/yo
/api/cuenta
/api/desbloqueos
/api/evento
/api/salir
/api/admin
/api/contenido/expedientes/[slug]
```

## Rutas heredadas y límites

- `/novelas`, `/novelas/[slug]`, `/novelas/[slug]/comic`, `/personajes` y `/personajes/[slug]` se conservan como alias o redirecciones a las rutas actuales.
- `/expedientes/el-pacto-1962` redirige a `/expedientes/el-pacto`.
- Las categorías sin contenido publicado no llevan a páginas vacías; «Entrevistas» se indica como próxima/preparación.
- Las piezas clasificadas no se enumeran como rutas públicas ni se representan como lector disponible.
- El diálogo «El universo», el acceso, los paneles de contexto y ShowReader son ventanas; no tienen URL propia.
- El visor aún no presenta enlaces internos a personajes o antecedentes; al cerrar una lectura conserva el progreso y devuelve el foco y el scroll al punto de entrada.
