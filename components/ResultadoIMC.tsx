"use client";

import { useMemo, useState } from "react";
import GuardarRegistro from "./GuardarRegistro";
import SelectorFavoritos from "./SelectorFavoritos";
import MenuSemanal from "./MenuSemanal";
import GaugeIMC from "./GaugeIMC";
import { obtenerAlimentosLocales, type AlimentoLocal } from "@/lib/alimentos-locales";
import {
  generarMenuSemanal,
  kcalDelPlan,
  planDesdeCalorias,
  type DiaMenu,
  type PlanCalorico,
} from "@/lib/menu";

interface ResultadoIMC {
  imc: number;
  categoria: "Bajo peso" | "Normal" | "Sobrepeso" | "Obeso";
  calorias: number;
  macros: {
    proteinas: number;
    carbohidratos: number;
    grasas: number;
  };
}

interface DatosUsuario {
  peso: number;
  altura: number;
  sexo: "hombre" | "mujer";
  edad: number;
  actividad: string;
}

interface Props {
  resultado: ResultadoIMC;
  datosUsuario: DatosUsuario;
}

const RECOMENDACION: Record<ResultadoIMC["categoria"], string> = {
  "Bajo peso": "Conviene aumentar peso de forma gradual y con seguimiento.",
  Normal: "Mantén el peso actual con un patrón alimentario estable.",
  Sobrepeso: "Un déficit calórico moderado ayuda a reducir peso con seguridad.",
  Obeso: "Consulta a un profesional de la salud antes de un plan restrictivo.",
};

export default function ResultadoIMC({ resultado, datosUsuario }: Props) {
  const [menu, setMenu] = useState<DiaMenu[] | null>(null);
  const [semilla, setSemilla] = useState(0);
  const [favoritos, setFavoritos] = useState<Record<string, AlimentoLocal[]>>(
    {}
  );
  const [mostrarGuardar, setMostrarGuardar] = useState(false);

  const alimentos = useMemo(() => obtenerAlimentosLocales(), []);
  const plan: PlanCalorico = planDesdeCalorias(resultado.calorias);

  const armarMenu = (
    seleccion: Record<string, AlimentoLocal[]>,
    nuevaSemilla = 0
  ) => {
    setFavoritos(seleccion);
    setSemilla(nuevaSemilla);
    setMenu(generarMenuSemanal(plan, seleccion, alimentos, nuevaSemilla));
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(45,106,79,0.06)] md:p-8">
        <h3 className="mb-6 text-xl font-semibold text-ink">
          Tu resultado de IMC
        </h3>
        <GaugeIMC imc={resultado.imc} categoria={resultado.categoria} />
        <p className="mt-5 text-sm leading-relaxed text-muted">
          {RECOMENDACION[resultado.categoria]}
        </p>
      </section>

      <section className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(45,106,79,0.06)] md:p-8">
        <h3 className="mb-5 text-xl font-semibold text-ink">
          Plan calórico recomendado
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <Dato etiqueta="Calorías estimadas" valor={`${resultado.calorias}`} extra="kcal / día" />
          <Dato etiqueta="Plan del menú" valor={`${kcalDelPlan(plan)}`} extra="kcal" />
          <Dato
            etiqueta="Perfil"
            valor={`${datosUsuario.peso} kg`}
            extra={`${datosUsuario.altura} m · ${datosUsuario.edad} años`}
          />
        </div>

        <div className="mt-6 space-y-3">
          <p className="text-sm font-medium text-ink">Macronutrientes</p>
          <BarraMacro
            label="Proteínas"
            gramos={resultado.macros.proteinas}
            porcentaje={(resultado.macros.proteinas * 4) / resultado.calorias}
            color="bg-brand"
          />
          <BarraMacro
            label="Carbohidratos"
            gramos={resultado.macros.carbohidratos}
            porcentaje={(resultado.macros.carbohidratos * 4) / resultado.calorias}
            color="bg-brand-light"
          />
          <BarraMacro
            label="Grasas"
            gramos={resultado.macros.grasas}
            porcentaje={(resultado.macros.grasas * 9) / resultado.calorias}
            color="bg-[#74C69D]"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(45,106,79,0.06)] md:p-8">
        <SelectorFavoritos
          alimentos={alimentos}
          plan={plan}
          onGenerar={(seleccion) => armarMenu(seleccion, 0)}
        />
      </section>

      {menu && (
        <section className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(45,106,79,0.06)] md:p-8">
          <MenuSemanal
            menu={menu}
            plan={plan}
            onRegenerar={() => armarMenu(favoritos, semilla + 1)}
          />
        </section>
      )}

      <div className="print:hidden">
        <button
          type="button"
          onClick={() => setMostrarGuardar(!mostrarGuardar)}
          className="rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-semibold text-brand hover:bg-brand-muted"
        >
          {mostrarGuardar ? "Ocultar registro" : "Guardar registro"}
        </button>
      </div>

      {mostrarGuardar && (
        <GuardarRegistro
          resultado={resultado}
          datosUsuario={datosUsuario}
          plan={plan}
          onGuardar={() => setMostrarGuardar(false)}
        />
      )}
    </div>
  );
}

function Dato({
  etiqueta,
  valor,
  extra,
}: {
  etiqueta: string;
  valor: string;
  extra: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-3">
      <p className="text-xs font-medium uppercase tracking-wide text-muted">
        {etiqueta}
      </p>
      <p className="mt-1 text-2xl font-semibold text-brand">{valor}</p>
      <p className="text-xs text-muted">{extra}</p>
    </div>
  );
}

function BarraMacro({
  label,
  color,
  gramos,
  porcentaje,
}: {
  label: string;
  color: string;
  gramos: number;
  porcentaje: number;
}) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span className="text-muted">{label}</span>
        <span className="font-medium text-ink">{gramos} g</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-surface">
        <div
          className={`${color} h-1.5 rounded-full`}
          style={{ width: `${Math.min(100, porcentaje * 100)}%` }}
        />
      </div>
    </div>
  );
}
