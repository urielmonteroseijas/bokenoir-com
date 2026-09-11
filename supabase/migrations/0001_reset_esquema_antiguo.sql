-- ============================================================
-- 0001 · RESET DEL ESQUEMA ANTIGUO (versión MiniMax)
-- Ejecutar en el SQL Editor del panel de Supabase.
--
-- Borra las tablas de la versión anterior del sitio, en la que el
-- contenido (novelas, timeline, contenido exclusivo, fan content)
-- vivía en la base de datos. En la versión actual el contenido vive
-- en el repositorio; la base de datos solo guarda usuarios, niveles
-- y actividad. Las cuentas de auth.users NO se tocan.
-- ============================================================

drop table if exists public.fan_content cascade;
drop table if exists public.contenido_exclusivo cascade;
drop table if exists public.eventos_timeline cascade;
drop table if exists public.novelas cascade;
drop table if exists public.profiles cascade;

-- Tablas de la versión Lovable, por si el proyecto las tuviera
drop table if exists public.chapter_characters cascade;
drop table if exists public.chapters cascade;
drop table if exists public.characters cascade;
drop table if exists public.novels cascade;
drop function if exists public.update_updated_at_column() cascade;
