"use client";

import { kcalDelPlan, type DiaMenu, type PlanCalorico, type TipoTiempo } from "@/lib/menu";

interface Props {
  menu: DiaMenu[];
  plan: PlanCalorico;
  onRegenerar: () => void;
}

const COLOR_TIEMPO: Record<TipoTiempo, string> = {
  desayuno: "bg-[#E8F5EE] text-brand",
  colacion_manana: "bg-surface text-muted",
  comida: "bg-[#D8F3DC] text-brand-dark",
  colacion_tarde: "bg-surface text-muted",
  cena: "bg-[#E8F5EE] text-brand",
};

export default function MenuSemanal({ menu, plan, onRegenerar }: Props) {
  if (menu.length === 0) return null;

  const tiempos = menu[0].tiempos;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-ink">Tu menú de 7 días</h3>
          <p className="mt-1 text-sm text-muted">
            Plan {kcalDelPlan(plan)} kcal · raciones del plan con tus alimentos
            seleccionados.
          </p>
        </div>
        <div className="flex gap-2 print:hidden">
          <button
            type="button"
            onClick={onRegenerar}
            className="rounded-xl border border-line px-4 py-2 text-sm font-semibold text-brand hover:bg-brand-muted"
          >
            Generar otra semana
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Imprimir
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="min-w-[860px] w-full border-collapse text-left text-sm">
          <thead>
            <tr className="bg-brand text-white">
              <th className="w-32 px-3 py-3 font-medium">Tiempo</th>
              {menu.map((dia) => (
                <th key={dia.nombre} className="px-3 py-3 font-medium">
                  {dia.nombre}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tiempos.map((tiempo, index) => (
              <tr key={tiempo.tipo} className="border-t border-line align-top">
                <th
                  className={`px-3 py-3 text-left text-xs font-semibold uppercase tracking-wide ${COLOR_TIEMPO[tiempo.tipo]}`}
                >
                  {tiempo.nombre}
                </th>
                {menu.map((dia) => (
                  <td key={`${dia.nombre}-${tiempo.tipo}`} className="px-3 py-3">
                    <ul className="space-y-1.5 text-ink">
                      {dia.tiempos[index].items.map((item) => (
                        <li
                          key={`${dia.nombre}-${tiempo.tipo}-${item.alimento.id}`}
                          className="leading-snug"
                        >
                          {item.descripcion}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
