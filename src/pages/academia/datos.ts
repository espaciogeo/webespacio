// Datos compartidos por las pantallas de la plataforma.
import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { aSlug } from '../../content/programas';

export type CursoBase = { id: string; slug: string; titulo: string; estado: string; imagen: { ruta: string } | null };
export type CursoFila = CursoBase & { total: number; hechas: number };
export type Programa = { id: string; estado: string; desde: string | null; hasta: string | null; nombre: string; cohorte: { nombre: string; whatsapp_url: string | null; whatsapp_nombre: string | null } | null; cursos: CursoFila[]; total: number; hechas: number };
export type Ultima = { vista_en: string; leccion: { slug: string; titulo: string } | null; curso: { slug: string; titulo: string } | null };

// La dirección SIEMPRE sale del título: si cambia el título, cambia la dirección (22/12/2026, Pablo).
export const rutaCurso = (c: { titulo: string }) => `/academia/${aSlug(c.titulo)}/`;
export const rutaClase = (c: { titulo: string }, l: { titulo: string }) => `${rutaCurso(c)}${aSlug(l.titulo)}/`;
// Primero por título; si no, por la dirección vieja de WordPress (links guardados).
export const porRuta = <T extends { slug: string; titulo: string }>(xs: T[], ruta?: string): T | null => xs.find((x) => aSlug(x.titulo) === ruta) ?? xs.find((x) => x.slug === ruta) ?? null;

export const CURSO_SEL = 'id,slug,titulo,estado,imagen:medios(ruta)';
export const pct = (h: number, t: number) => (t ? Math.round((100 * h) / t) : 0);
export const fecha = (iso?: string | null) => (iso ? new Date(iso).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');

type FilaIns = {
  id: string; estado: string; fecha_inicio: string | null; fecha_fin: string | null;
  programa: { id: string; nombre: string; programa_cursos: { orden: number; curso: CursoBase | null }[] } | null;
  cohorte: Programa['cohorte'];
};
export type Recorrido = { cargando: boolean; programas: Programa[]; todos: CursoFila[]; ultima: Ultima | null; total: number; hechas: number; semana: number };

export function useRecorrido(): Recorrido {
  const a = useAuth();
  const [r, setR] = useState<Recorrido>({ cargando: true, programas: [], todos: [], ultima: null, total: 0, hechas: 0, semana: 0 });
  useEffect(() => {
    if (!a.perfil) return;
    const yo = a.perfil.id;
    let vivo = true;
    (async () => {
      const [i, u, t, p] = await Promise.all([
        supabase.from('inscripciones')
          .select(`id,estado,fecha_inicio,fecha_fin,programa:programas(id,nombre,programa_cursos(orden,curso:cursos(${CURSO_SEL}))),cohorte:cohortes(nombre,whatsapp_url,whatsapp_nombre)`)
          .eq('perfil_id', yo).in('estado', ['activa', 'completada', 'pausada']),
        supabase.from('ultima_leccion').select('vista_en,leccion:lecciones(slug,titulo),curso:cursos(slug,titulo)').eq('perfil_id', yo).order('vista_en', { ascending: false }).limit(1).maybeSingle(),
        a.esEquipo ? supabase.from('cursos').select(CURSO_SEL).order('titulo') : Promise.resolve({ data: [] }),
        supabase.from('progreso').select('leccion_id,completada_en').eq('perfil_id', yo).eq('completada', true),
      ]);
      const ins = (i.data ?? []) as unknown as FilaIns[];
      const todos = (t.data ?? []) as unknown as CursoBase[];
      const ids = new Set(todos.map((c) => c.id));
      ins.forEach((x) => x.programa?.programa_cursos.forEach((pc) => pc.curso && ids.add(pc.curso.id)));
      const { data: ls } = ids.size ? await supabase.from('lecciones').select('id,curso_id').in('curso_id', [...ids]) : { data: [] };
      if (!vivo) return;
      const prog = (p.data ?? []) as { leccion_id: string; completada_en: string | null }[];
      const hechasSet = new Set(prog.map((x) => x.leccion_id));
      const av = new Map<string, { total: number; hechas: number }>();
      for (const l of (ls ?? []) as { id: string; curso_id: string }[]) {
        const v = av.get(l.curso_id) ?? { total: 0, hechas: 0 };
        v.total++; if (hechasSet.has(l.id)) v.hechas++;
        av.set(l.curso_id, v);
      }
      const fila = (c: CursoBase): CursoFila => ({ ...c, ...(av.get(c.id) ?? { total: 0, hechas: 0 }) });
      const suma = (xs: CursoFila[]) => xs.reduce((s, c) => ({ total: s.total + c.total, hechas: s.hechas + c.hechas }), { total: 0, hechas: 0 });
      const programas = ins.filter((x) => x.programa).map((x): Programa => {
        const cursos = x.programa!.programa_cursos.slice().sort((q, w) => q.orden - w.orden).filter((pc) => pc.curso).map((pc) => fila(pc.curso!));
        return { id: x.id, estado: x.estado, desde: x.fecha_inicio, hasta: x.fecha_fin, nombre: x.programa!.nombre, cohorte: x.cohorte, cursos, ...suma(cursos) };
      }).sort((q, w) => Number(w.nombre === 'Formación Profesional') - Number(q.nombre === 'Formación Profesional') || q.nombre.localeCompare(w.nombre));
      const unicos = [...new Map(programas.flatMap((x) => x.cursos).map((c) => [c.id, c])).values()];
      const hace7 = Date.now() - 7 * 86400000;
      setR({ cargando: false, programas, todos: todos.map(fila), ultima: (u.data as unknown as Ultima) ?? null, ...suma(unicos), semana: prog.filter((x) => x.completada_en && +new Date(x.completada_en) > hace7).length });
    })();
    return () => { vivo = false; };
  }, [a.perfil, a.esEquipo]);
  return r;
}
