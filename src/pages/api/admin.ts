/**
 * Acciones del panel de administración (solo perfiles con es_admin).
 *   accion=nivel        → cambia nivel / admin de un usuario
 *   accion=invitacion   → crea un código de invitación
 *   accion=override     → fija visibilidad / nivel de una pieza de contenido
 *   accion=override-quitar
 *   accion=hipotesis    → cambia el estado de una hipótesis
 */
import type { APIRoute } from 'astro';
import { createSupabaseAdmin } from '../../lib/supabase';

export const prerender = false;

const NIVELES = new Set(['iniciado', 'complice', 'cronista']);
const NIVELES_MIN = new Set(['visitante', 'iniciado', 'complice', 'cronista']);
const VIS = new Set(['publico', 'clasificado', 'oculto']);

function codigoAleatorio(): string {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = 'BN-';
  for (let i = 0; i < 8; i++) s += abc[Math.floor(Math.random() * abc.length)];
  return s;
}

export const POST: APIRoute = async ({ locals, request, redirect }) => {
  if (!locals.perfil?.es_admin) return new Response('No encontrado', { status: 404 });
  const form = await request.formData();
  const accion = String(form.get('accion') ?? '');
  const admin = createSupabaseAdmin();

  if (accion === 'nivel') {
    const id = String(form.get('id') ?? '');
    const nivel = String(form.get('nivel') ?? '');
    const esAdmin = form.get('es_admin') === 'on';
    if (!id || !NIVELES.has(nivel)) return redirect('/admin?error=nivel', 303);
    // Un admin no puede quitarse a sí mismo la administración por accidente.
    const patch: Record<string, unknown> = { nivel };
    if (id !== locals.perfil.id) patch.es_admin = esAdmin;
    await admin.from('perfiles').update(patch).eq('id', id);
    return redirect('/admin?ok=nivel#usuarios', 303);
  }

  if (accion === 'invitacion') {
    const nivel = String(form.get('nivel') ?? 'cronista');
    const usosMax = Math.max(1, Math.min(100, Number(form.get('usos_max') ?? 1) || 1));
    const codigo = String(form.get('codigo') ?? '').trim().toUpperCase().slice(0, 32) || codigoAleatorio();
    if (!NIVELES.has(nivel)) return redirect('/admin?error=invitacion', 303);
    await admin.from('invitaciones').insert({ codigo, nivel, usos_max: usosMax, creado_por: locals.perfil.id });
    return redirect('/admin?ok=invitacion#invitaciones', 303);
  }

  if (accion === 'override') {
    const coleccion = String(form.get('coleccion') ?? '');
    const slug = String(form.get('slug') ?? '');
    const visibilidad = String(form.get('visibilidad') ?? '');
    const nivelMinimo = String(form.get('nivel_minimo') ?? '');
    if (!coleccion || !slug) return redirect('/admin?error=override', 303);
    await admin.from('contenido_overrides').upsert({
      coleccion,
      slug,
      visibilidad: VIS.has(visibilidad) ? visibilidad : null,
      nivel_minimo: NIVELES_MIN.has(nivelMinimo) ? nivelMinimo : null,
      updated_at: new Date().toISOString(),
    });
    return redirect('/admin?ok=override#contenido', 303);
  }

  if (accion === 'override-quitar') {
    const coleccion = String(form.get('coleccion') ?? '');
    const slug = String(form.get('slug') ?? '');
    await admin.from('contenido_overrides').delete().eq('coleccion', coleccion).eq('slug', slug);
    return redirect('/admin?ok=override#contenido', 303);
  }

  if (accion === 'hipotesis') {
    const id = Number(form.get('id'));
    const estado = String(form.get('estado') ?? '');
    const notaArchivo = String(form.get('nota_archivo') ?? '').trim().slice(0, 600) || null;
    const notaAutorRaw = String(form.get('nota_autor') ?? '').trim().slice(0, 60);
    const notaAutor = notaArchivo ? (notaAutorRaw || 'Archivo') : null;
    if (!id || !['recibida', 'leida', 'destacada', 'descartada'].includes(estado)) return redirect('/admin?error=hipotesis', 303);
    await admin
      .from('hipotesis')
      .update({ estado, nota_archivo: notaArchivo, nota_autor: notaAutor })
      .eq('id', id);
    return redirect('/admin?ok=hipotesis#hipotesis', 303);
  }

  return redirect('/admin', 303);
};
