/**
 * Acciones de la cuenta del lector (formularios de /archivo):
 *   accion=alias       → cambia el alias
 *   accion=hipotesis   → envía una hipótesis
 *   accion=invitacion  → canjea un código de invitación
 *   accion=borrar      → elimina la cuenta y todos sus datos
 */
import type { APIRoute } from 'astro';
import { createSupabaseAdmin } from '../../lib/supabase';

export const prerender = false;

export const POST: APIRoute = async ({ locals, request, redirect }) => {
  if (!locals.user || !locals.supabase) return redirect('/acceso?next=/archivo', 303);
  const form = await request.formData();
  const accion = String(form.get('accion') ?? '');
  const sb = locals.supabase;
  const uid = locals.user.id;

  if (accion === 'alias') {
    const alias = String(form.get('alias') ?? '').trim().slice(0, 40);
    if (alias.length < 2) return redirect('/archivo?error=alias', 303);
    await sb.from('perfiles').update({ alias }).eq('id', uid);
    return redirect('/archivo?ok=alias', 303);
  }

  if (accion === 'hipotesis') {
    const texto = String(form.get('texto') ?? '').trim().slice(0, 2000);
    const ref = String(form.get('ref') ?? '').trim().slice(0, 120) || null;
    if (texto.length < 10) return redirect('/archivo?error=hipotesis#hipotesis', 303);
    const { error } = await sb.from('hipotesis').insert({ user_id: uid, texto, ref });
    return redirect(error ? '/archivo?error=hipotesis#hipotesis' : '/archivo?ok=hipotesis#hipotesis', 303);
  }

  if (accion === 'invitacion') {
    const codigo = String(form.get('codigo') ?? '').trim().slice(0, 64);
    if (!codigo) return redirect('/archivo?error=invitacion', 303);
    const { error } = await sb.rpc('canjear_invitacion', { p_codigo: codigo });
    return redirect(error ? '/archivo?error=invitacion' : '/archivo?ok=invitacion', 303);
  }

  if (accion === 'borrar') {
    if (String(form.get('confirmar') ?? '') !== 'BORRAR') return redirect('/archivo?error=borrar', 303);
    const admin = createSupabaseAdmin();
    await admin.auth.admin.deleteUser(uid); // perfiles, eventos e hipótesis caen en cascada
    await sb.auth.signOut();
    return redirect('/?cuenta=borrada', 303);
  }

  return redirect('/archivo', 303);
};
