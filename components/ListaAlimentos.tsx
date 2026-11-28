"use client";

import { useEffect, useState } from "react";
import { supabase, supabaseConfigurado } from "@/lib/supabase";
import { obtenerAlimentosLocales } from "@/lib/alimentos-locales";

interface Alimento {
  id: string;
  nombre: string;
  racion: string;
  categoria: string;
  calorias: number;
  planes_permitidos?: string[];
}

interface Props {
  plan: "plan_1400" | "plan_1800" | "plan_2000";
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

export default function ListaAlimentos({ plan }: Props) {
  const [alimentos, setAlimentos] = useState<Alimento[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string>("");
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>("");
  const [categorias, setCategorias] = useState<string[]>([]);

  useEffect(() => {
    cargarAlimentos();
  }, [plan]);

  const aplicarLista = (lista: Alimento[]) => {
    const alimentosFiltrados = lista.filter((alimento) => {
      if (!alimento.planes_permitidos || alimento.planes_permitidos.length === 0) {
        return true;
      }
      return alimento.planes_permitidos.includes(plan);
    });

    setAlimentos(alimentosFiltrados);
    const cats = Array.from(new Set(alimentosFiltrados.map((a) => a.categoria)));
    setCategorias(cats);
    if (cats.length > 0) {
      setCategoriaSeleccionada(cats[0]);
    }
  };

  const cargarAlimentos = async () => {
    try {
      setCargando(true);
      setError("");

      if (supabaseConfigurado) {
        const { data, error: dbError } = await supabase
          .from("alimentos")
          .select("*")
          .order("categoria", { ascending: true })
          .order("nombre", { ascending: true });

        if (!dbError && data && data.length > 0) {
          aplicarLista(data as Alimento[]);
          return;
        }
      }

      aplicarLista(obtenerAlimentosLocales() as Alimento[]);
    } catch (err) {
      console.error("Error:", err);
      aplicarLista(obtenerAlimentosLocales() as Alimento[]);
    } finally {
      setCargando(false);
    }
  };

  if (cargando) {
    return (
      <div className="py-8 text-center">
        <p className="text-sm text-muted">Cargando alimentos permitidos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-100 bg-red-50 p-4">
        <p className="text-sm text-red-800">{error}</p>
      </div>
    );
  }

  if (alimentos.length === 0) {
    return (
      <div className="rounded-xl border border-line bg-surface p-4">
        <p className="text-sm text-muted">
          No hay alimentos disponibles para este plan.
        </p>
      </div>
    );
  }

  const alimentosPorCategoria = alimentos.filter(
    (a) => a.categoria === categoriaSeleccionada
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-ink">Alimentos permitidos</h3>
        <p className="mt-1 text-sm text-muted">
          Alimentos que puedes consumir dentro de tu plan calórico. Las porciones
          están indicadas en cada uno.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categorias.map((categoria) => {
          const activa = categoriaSeleccionada === categoria;
          return (
            <button
              key={categoria}
              type="button"
              onClick={() => setCategoriaSeleccionada(categoria)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                activa
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-white text-muted hover:border-brand-light"
              }`}
            >
              {activa && <CheckIcon />}
              {categoria}
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <div className="border-b border-line bg-surface px-4 py-3">
          <h4 className="font-semibold text-ink">
            {categoriaSeleccionada}{" "}
            <span className="font-normal text-muted">
              ({alimentosPorCategoria.length})
            </span>
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 p-4">
          {alimentosPorCategoria.map((alimento) => (
            <div
              key={alimento.id}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink"
            >
              <span>{alimento.nombre}</span>
              <span className="text-muted">· {alimento.racion}</span>
              {alimento.calorias > 0 && (
                <span className="rounded-full bg-brand-muted px-1.5 text-[11px] font-medium text-brand">
                  {alimento.calorias} kcal
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="border-t border-line bg-surface px-4 py-3 text-sm text-muted">
          Combina estos alimentos dentro de tu plan calórico. Consulta a un
          nutriólogo para un plan personalizado.
        </div>
      </div>
    </div>
  );
}
