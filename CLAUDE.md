# Contexto para Claude Code — bokenoir.com

Este es el **Core editorial** del universo Boke Noir. Hub principal. Punto de entrada para lectores curiosos, críticos, periodistas y editoriales.

## Propósito

bokenoir.com es la puerta al universo. No es un blog del autor (eso es `urielmonteroseijas.com`). No es donde se leen las novelas (eso es `bokenoir.showreader.com`). Es **el mapa**: quién habita este mundo, qué novelas existen, qué orbitales lo expanden, dónde está cada cosa.

## Audiencias

1. **Lector nuevo** que llega por curiosidad y necesita entender qué es Boke Noir en 30 segundos.
2. **Lector iniciado** que quiere profundizar — fichas de personajes, fragmentos, mapa orbital.
3. **Periodista o crítico** que necesita material de prensa.
4. **Editorial o productora** que evalúa el universo como propiedad transmedia.

## Modelo de acceso progresivo

Cuatro niveles, ya canonizados conceptualmente:

- **Visitante** — acceso público, sin registro.
- **Iniciado** — registro gratuito.
- **Cómplice** — interacción sostenida (no pago).
- **Cronista** — invitación, contribución al canon.

Las decisiones abiertas son: nomenclatura final (¿se mantienen estos nombres o se cambian a un registro más "oficina de detective"?) y métricas concretas que disparan la progresión Iniciado → Cómplice.

## Arquitectura conceptual

**Core + Orbitales.** El Core es esta web. Los orbitales son sitios externos que expanden el universo:

- **Avatares** — sitios de personaje (`abigail.bio`, posibles `ray.show`, `natalia.show`...).
- **Fachadas** — webs corporativas ficticias (`canaan.investments`, `labuganvilla.villas`...).
- **Capítulos** — sitios o subdominios dedicados a una novela concreta.
- **Episodios** — implementaciones Show Reader (`bokenoir.showreader.com`).

bokenoir.com enlaza a todos los orbitales. Los orbitales enlazan entre ellos sin pasar por el Core (saltos laterales tipo electrón).

## Estética

Noir mediterráneo editorial cálido. Ver `CLAUDE.md` raíz del workspace para detalles de tipografías y paleta. Distintivo de este sitio frente al resto: aquí domina la **densidad editorial**: textos largos, fichas de personaje, sinopsis, manifiesto. Es el sitio más "revista digital" del ecosistema.

## Estado actual

- Existe versión en **Lovable** con efectos visuales que gustan (descargada en `_archivo/lovable-export/`).
- Existe versión en **MiniMax** más elegante visualmente, sin esos efectos (descargada en `_archivo/minimax-export/`).
- Tarea pendiente: destilar lo mejor de ambas en este proyecto, que será el único que se siga editando.

## Stack sugerido

- Next.js (App Router) cuando se haga la migración planificada.
- Por ahora puede empezar como sitio HTML/CSS/JS estático si se prefiere validar contenido y diseño antes de framework.
- Tailwind CSS para utilidades.
- Despliegue en Vercel.

## Dominio y despliegue

- **Producción:** bokenoir.com
- **Plataforma sugerida:** Vercel
- **Branch de producción:** `main`

## Tareas iniciales propuestas

1. Inicializar repo Git aquí (`git init`).
2. Decidir stack (Next.js desde el principio o HTML estático provisional).
3. Importar de `_archivo/lovable-export/` los componentes con efectos a conservar.
4. Importar de `_archivo/minimax-export/` los principios de jerarquía visual y elegancia.
5. Construir homepage como mapa orbital interactivo.
