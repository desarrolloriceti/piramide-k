import type { AlimentoLocal } from "@/lib/alimentos-locales";
import { CATEGORIAS_ALIMENTO } from "@/lib/alimentos-locales";

export type PlanCalorico = "plan_1400" | "plan_1800" | "plan_2000";
export type TipoTiempo =
  | "desayuno"
  | "colacion_manana"
  | "comida"
  | "colacion_tarde"
  | "cena";

export interface SlotComida {
  categoria: string;
  raciones: number;
}

export interface ItemMenu {
  alimento: AlimentoLocal;
  raciones: number;
  descripcion: string;
}

export interface TiempoComida {
  tipo: TipoTiempo;
  nombre: string;
  items: ItemMenu[];
}

export interface DiaMenu {
  dia: number;
  nombre: string;
  tiempos: TiempoComida[];
}

const NOMBRES_DIA = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];

export const NOMBRES_TIEMPO: Record<TipoTiempo, string> = {
  desayuno: "Desayuno",
  colacion_manana: "Colación mañana",
  comida: "Comida",
  colacion_tarde: "Colación tarde",
  cena: "Cena",
};

const ORDEN_TIEMPOS: TipoTiempo[] = [
  "desayuno",
  "colacion_manana",
  "comida",
  "colacion_tarde",
  "cena",
];

/**
 * Plantillas de raciones por tiempo de comida,
 * alineadas con los planes del JSON (1400 / 1800 / 2000 kcal).
 */
const PLANTILLAS: Record<PlanCalorico, Record<TipoTiempo, SlotComida[]>> = {
  plan_1400: {
    desayuno: [
      { categoria: "cereales_y_tuberculos", raciones: 2 },
      { categoria: "productos_de_origen_animal", raciones: 1 },
      { categoria: "frutas", raciones: 1 },
      { categoria: "azucares", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
    colacion_manana: [
      { categoria: "verduras", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
    comida: [
      { categoria: "productos_de_origen_animal", raciones: 2 },
      { categoria: "cereales_y_tuberculos", raciones: 3 },
      { categoria: "leguminosas", raciones: 1 },
      { categoria: "verduras", raciones: 1 },
      { categoria: "grasas", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
    colacion_tarde: [
      { categoria: "cereales_y_tuberculos", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
    cena: [
      { categoria: "leche", raciones: 1 },
      { categoria: "cereales_y_tuberculos", raciones: 2 },
      { categoria: "frutas", raciones: 1 },
      { categoria: "grasas", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
  },
  plan_1800: {
    desayuno: [
      { categoria: "cereales_y_tuberculos", raciones: 2 },
      { categoria: "productos_de_origen_animal", raciones: 1 },
      { categoria: "verduras", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
    colacion_manana: [
      { categoria: "frutas", raciones: 1 },
      { categoria: "cereales_y_tuberculos", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
    comida: [
      { categoria: "cereales_y_tuberculos", raciones: 3 },
      { categoria: "verduras", raciones: 1 },
      { categoria: "leguminosas", raciones: 1 },
      { categoria: "productos_de_origen_animal", raciones: 2 },
      { categoria: "moderados", raciones: 1 },
    ],
    colacion_tarde: [
      { categoria: "frutas", raciones: 1 },
      { categoria: "productos_de_origen_animal", raciones: 1 },
    ],
    cena: [
      { categoria: "cereales_y_tuberculos", raciones: 3 },
      { categoria: "leche", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
  },
  plan_2000: {
    desayuno: [
      { categoria: "leche", raciones: 1 },
      { categoria: "cereales_y_tuberculos", raciones: 2 },
      { categoria: "grasas", raciones: 1 },
      { categoria: "frutas", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
    colacion_manana: [
      { categoria: "frutas", raciones: 1 },
      { categoria: "verduras", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
    comida: [
      { categoria: "verduras", raciones: 1 },
      { categoria: "productos_de_origen_animal", raciones: 3 },
      { categoria: "cereales_y_tuberculos", raciones: 2 },
      { categoria: "leguminosas", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
    colacion_tarde: [
      { categoria: "grasas", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
    cena: [
      { categoria: "cereales_y_tuberculos", raciones: 2 },
      { categoria: "leguminosas", raciones: 1 },
      { categoria: "productos_de_origen_animal", raciones: 1 },
      { categoria: "moderados", raciones: 1 },
    ],
  },
};

export function planDesdeCalorias(calorias: number): PlanCalorico {
  if (calorias <= 1600) return "plan_1400";
  if (calorias <= 1900) return "plan_1800";
  return "plan_2000";
}

export function kcalDelPlan(plan: PlanCalorico): number {
  if (plan === "plan_1400") return 1400;
  if (plan === "plan_1800") return 1800;
  return 2000;
}

export function describirItem(alimento: AlimentoLocal, raciones: number): string {
  if (raciones <= 1) {
    return `${alimento.nombre} (${alimento.racion})`;
  }
  return `${raciones} raciones de ${alimento.nombre} (${alimento.racion} c/u)`;
}

const AGUA_O_TE: AlimentoLocal = {
  id: "moderados-agua-te",
  nombre: "Agua natural o té sin azúcar",
  racion: "1 taza",
  categoria: "Bebidas y condimentos",
  claveCategoria: "moderados",
  calorias: 0,
  planes_permitidos: ["plan_1400", "plan_1800", "plan_2000"],
};

function poolDeCategoria(
  clave: string,
  favoritos: Record<string, AlimentoLocal[]>,
  catalogo: AlimentoLocal[]
): AlimentoLocal[] {
  const elegidos = favoritos[clave] ?? [];
  if (elegidos.length > 0) return elegidos;
  if (clave === "moderados") return [AGUA_O_TE];
  return catalogo.filter((a) => a.claveCategoria === clave);
}

function elegirAlimento(
  pool: AlimentoLocal[],
  dia: number,
  slot: number,
  semilla: number,
  usadosEnTiempo: Set<string>
): AlimentoLocal | null {
  if (pool.length === 0) return null;

  const disponibles = pool.filter((a) => !usadosEnTiempo.has(a.id));
  const fuente = disponibles.length > 0 ? disponibles : pool;
  const indice = Math.abs(dia * 11 + slot * 3 + semilla) % fuente.length;
  return fuente[indice];
}

export function favoritosSuficientes(
  favoritos: Record<string, AlimentoLocal[]>
): { ok: boolean; faltantes: string[] } {
  const faltantes: string[] = [];

  for (const categoria of CATEGORIAS_ALIMENTO) {
    if (!categoria.esencial) continue;
    const cantidad = favoritos[categoria.clave]?.length ?? 0;
    if (cantidad < categoria.minimo) {
      faltantes.push(
        `${categoria.nombre} (mínimo ${categoria.minimo})`
      );
    }
  }

  return { ok: faltantes.length === 0, faltantes };
}

export function generarMenuSemanal(
  plan: PlanCalorico,
  favoritos: Record<string, AlimentoLocal[]>,
  catalogo: AlimentoLocal[],
  semilla = 0
): DiaMenu[] {
  const plantilla = PLANTILLAS[plan];
  const dias: DiaMenu[] = [];

  for (let d = 0; d < 7; d++) {
    const tiempos: TiempoComida[] = ORDEN_TIEMPOS.map((tipo, tiempoIndex) => {
      const slots = plantilla[tipo];
      const usados = new Set<string>();
      const items: ItemMenu[] = [];

      slots.forEach((slot, slotIndex) => {
        const pool = poolDeCategoria(slot.categoria, favoritos, catalogo);
        const alimento = elegirAlimento(
          pool,
          d,
          tiempoIndex * 10 + slotIndex,
          semilla,
          usados
        );
        if (!alimento) return;
        usados.add(alimento.id);
        items.push({
          alimento,
          raciones: slot.raciones,
          descripcion: describirItem(alimento, slot.raciones),
        });
      });

      return {
        tipo,
        nombre: NOMBRES_TIEMPO[tipo],
        items,
      };
    });

    dias.push({
      dia: d + 1,
      nombre: NOMBRES_DIA[d],
      tiempos,
    });
  }

  return dias;
}
