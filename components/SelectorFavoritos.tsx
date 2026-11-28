"use client";

import { useMemo, useState } from "react";
import {
  CATEGORIAS_ALIMENTO,
  agruparPorCategoria,
  type AlimentoLocal,
} from "@/lib/alimentos-locales";
import { favoritosSuficientes, kcalDelPlan, type PlanCalorico } from "@/lib/menu";

interface Props {
  alimentos: AlimentoLocal[];
  plan: PlanCalorico;
  onGenerar: (favoritos: Record<string, AlimentoLocal[]>) => void;
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
      <path
        d="M3.5 8.5 6.5 11.5 12.5 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SelectorFavoritos({ alimentos, plan, onGenerar }: Props) {
  const [seleccion, setSeleccion] = useState<Record<string, Set<string>>>({});
  const [categoriaActiva, setCategoriaActiva] = useState(
    CATEGORIAS_ALIMENTO[0].clave
  );
  const [error, setError] = useState("");

  const grupos = useMemo(() => agruparPorCategoria(alimentos), [alimentos]);
  const porId = useMemo(() => {
    const mapa = new Map<string, AlimentoLocal>();
    for (const alimento of alimentos) mapa.set(alimento.id, alimento);
    return mapa;
  }, [alimentos]);

  const favoritos = useMemo(() => {
    const resultado: Record<string, AlimentoLocal[]> = {};
    for (const [clave, ids] of Object.entries(seleccion)) {
      resultado[clave] = Array.from(ids)
        .map((id) => porId.get(id))
        .filter((a): a is AlimentoLocal => Boolean(a));
    }
    return resultado;
  }, [seleccion, porId]);

  const validacion = favoritosSuficientes(favoritos);
  const totalSeleccionados = Object.values(favoritos).reduce(
    (acc, lista) => acc + lista.length,
    0
  );

  const toggle = (clave: string, id: string) => {
    setError("");
    setSeleccion((prev) => {
      const actual = new Set(prev[clave] ?? []);
      if (actual.has(id)) actual.delete(id);
      else actual.add(id);
      return { ...prev, [clave]: actual };
    });
  };

  const handleGenerar = () => {
    if (!validacion.ok) {
      setError(`Selecciona al menos: ${validacion.faltantes.join(", ")}.`);
      return;
    }
    onGenerar(favoritos);
  };

  const listaActiva = grupos[categoriaActiva] ?? [];
  const categoriaMeta = CATEGORIAS_ALIMENTO.find(
    (c) => c.clave === categoriaActiva
  );

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-xl font-semibold text-ink">
          Elige tus alimentos favoritos
        </h3>
        <p className="mt-1 text-sm text-muted">
          Marca lo que sí comes. Armamos un menú de 7 días para tu plan de{" "}
          {kcalDelPlan(plan)} kcal, con las raciones de cada tiempo de comida.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIAS_ALIMENTO.map((categoria) => {
          const cantidad = seleccion[categoria.clave]?.size ?? 0;
          const completa = categoria.esencial
            ? cantidad >= categoria.minimo
            : cantidad > 0;
          const activa = categoriaActiva === categoria.clave;

          return (
            <button
              key={categoria.clave}
              type="button"
              onClick={() => setCategoriaActiva(categoria.clave)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                activa
                  ? "bg-brand text-white"
                  : completa
                    ? "bg-brand-muted text-brand"
                    : "bg-surface text-muted hover:bg-brand-muted"
              }`}
            >
              {categoria.nombre}
              <span className="ml-1 opacity-80">
                ({cantidad}
                {categoria.minimo > 0 ? `/${categoria.minimo}` : ""})
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs text-muted">
        {categoriaMeta?.esencial
          ? `Elige al menos ${categoriaMeta.minimo} en ${categoriaMeta.nombre.toLowerCase()}.`
          : "Opcional. Si no eliges, usamos opciones estándar del plan."}
      </p>

      <div className="flex flex-wrap gap-2">
        {listaActiva.map((alimento) => {
          const marcado = seleccion[categoriaActiva]?.has(alimento.id) ?? false;
          return (
            <button
              key={alimento.id}
              type="button"
              onClick={() => toggle(categoriaActiva, alimento.id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition ${
                marcado
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-white text-ink hover:border-brand-light"
              }`}
            >
              {marcado && <CheckIcon />}
              <span>{alimento.nombre}</span>
              <span className={marcado ? "text-brand-light" : "text-muted"}>
                · {alimento.racion}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-sm text-muted">
          {totalSeleccionados} alimento{totalSeleccionados === 1 ? "" : "s"}{" "}
          seleccionado{totalSeleccionados === 1 ? "" : "s"}
        </p>
        <button
          type="button"
          onClick={handleGenerar}
          className="rounded-xl bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark"
        >
          Armar menú de 7 días
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}
    </div>
  );
}
