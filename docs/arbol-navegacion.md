# Árbol de navegación de Boke Noir

Arquitectura consolidada tras la reorganización `clean-core`: 4 pilares reales en cabecera, scroll editorial fluido sin `scroll-snap` obligatorio, 1 contenido = 1 URL compartible, *La Mirada de Eva* como espacio autónomo y Tablón de Hipótesis moderado en Supabase.

## Menú global

```text
BOKE NOIR (sello + marca) → /
├── Novelas → /novelas
│   └── /novelas/[slug] (sinopsis + muestra directa en ShowReader + compra + hipótesis)
├── Historias → /historias
│   └── /historias/[slug] (Crónicas 35mm 1960–2009, diarios, dossiers y futuros cómics canónicos + hipótesis)
├── Cronología → /cronologia
│   ├── Expedientes públicos → /historias/[slug]
│   └── Expedientes clasificados (1995, 2006, 2014–2019) → desbloqueo SSR en línea por nivel
├── Personajes → /personajes
│   ├── /personajes/eva-hernandez
│   └── /personajes/[slug] (El Detective, Abigaíl Pérez, Ray Salazar, Natalia Clemente)
└── Entrar / Mi archivo → /acceso o /archivo (sin modal intermedio)
```

## Espacios transversales y comunidad

```text
Tablón de hipótesis → /hipotesis (lectura pública de destacadas + envío para registrados)
La Mirada de Eva → /la-mirada-de-eva (espacio autónomo, fuera de cabecera y pantalla 2 de home)
├── Boke Noir → /la-mirada-de-eva/boke-noir (solo emisiones disponibles)
├── Reseñas → /la-mirada-de-eva/resenas y /la-mirada-de-eva/resenas/[slug]
└── Noticias → /la-mirada-de-eva/noticias y /la-mirada-de-eva/noticias/[slug]

Área de lectores (requiere sesión) → /archivo
├── Lecturas → /archivo/lecturas
├── Tablón público → /hipotesis
└── Administración (solo administradores) → /admin (incluye moderación y réplica de hipótesis)

Páginas de proyecto:
├── Manifiesto del género → /genero
├── Contacto → /contacto
└── Privacidad → /privacidad
```

## Redirecciones heredadas (`astro.config.mjs`)

- `/filtraciones` y `/filtraciones/[slug]` → `/novelas` y `/novelas/[slug]`
- `/filtraciones/[slug]/comic` y `/novelas/[slug]/comic` → `/novelas/[slug]`
- `/fichas` y `/fichas/[slug]` → `/personajes` y `/personajes/[slug]`
- `/expedientes` → `/cronologia`
- `/expedientes/[slug]` y `/expedientes/el-pacto-1962` → `/historias/[slug]`
- `/contramarea` y `/filtraciones/la-mirada-de-eva/**` → `/la-mirada-de-eva/**`
- `/lector` → `/novelas`
- `/abigail`, `/abigail-ep01`, `/abigail-muestra` → `/historias` (retirada temporal de pruebas no canónicas)
