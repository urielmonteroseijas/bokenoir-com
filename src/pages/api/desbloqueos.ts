/**
 * Qué expedientes clasificados puede abrir el lector actual. Lo consulta la
 * cronología (estática) para convertir los tachados en abribles. Tiene en
 * cuenta los overrides del panel de administración.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { nivelSuficiente, type Nivel } from '../../lib/supabase';

export const prerender = false;

export const GET: APIRoute = async ({ locals }) => {
  const nivel: Nivel = locals.perfil?.nivel ?? 'visitante';
  const expedientes = await getCollection('expedientes');

  let overrides: Record<string, { visibilidad: string | null; nivel_minimo: string | null }> = {};
  if (locals.supabase) {
    const { data } = await locals.supabase
      .from('contenido_overrides')
      .select('slug, visibilidad, nivel_minimo')
      .eq('coleccion', 'expedientes');
    for (const o of data ?? []) overrides[o.slug] = { visibilidad: o.visibilidad, nivel_minimo: o.nivel_minimo };
  }

  const slugs = expedientes
    .filter(e => {
      const o = overrides[e.id];
      const visibilidad = o?.visibilidad ?? e.data.visibilidad;
      const requerido = (o?.nivel_minimo ?? e.data.nivelMinimo) as Nivel;
      return visibilidad === 'clasificado' && nivelSuficiente(nivel, requerido);
    })
    .map(e => e.id);

  return new Response(JSON.stringify({ nivel, slugs }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
};
