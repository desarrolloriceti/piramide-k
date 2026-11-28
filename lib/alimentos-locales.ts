import datos from "@/data/alimentos.json";

export interface AlimentoLocal {
  id: string;
  nombre: string;
  racion: string;
  categoria: string;
  claveCategoria: string;
  calorias: number;
  planes_permitidos: string[];
}

export interface CategoriaAlimento {
  clave: string;
  nombre: string;
  esencial: boolean;
  minimo: number;
}

export const CATEGORIAS_ALIMENTO: CategoriaAlimento[] = [
  {
    clave: "cereales_y_tuberculos",
    nombre: "Cereales y tubérculos",
    esencial: true,
    minimo: 2,
  },
  { clave: "verduras", nombre: "Verduras", esencial: true, minimo: 2 },
  { clave: "frutas", nombre: "Frutas", esencial: true, minimo: 2 },
  {
    clave: "productos_de_origen_animal",
    nombre: "Proteínas",
    esencial: true,
    minimo: 2,
  },
  { clave: "leche", nombre: "Leche y derivados", esencial: true, minimo: 1 },
  { clave: "leguminosas", nombre: "Leguminosas", esencial: true, minimo: 1 },
  { clave: "grasas", nombre: "Grasas", esencial: true, minimo: 1 },
  { clave: "azucares", nombre: "Azúcares", esencial: false, minimo: 0 },
  { clave: "moderados", nombre: "Bebidas y condimentos", esencial: false, minimo: 0 },
];

const PLANES_POR_CATEGORIA: Record<string, string[]> = {
  verduras: ["plan_1400", "plan_1800", "plan_2000"],
  frutas: ["plan_1400", "plan_1800", "plan_2000"],
  productos_de_origen_animal: ["plan_1400", "plan_1800", "plan_2000"],
  leche: ["plan_1400", "plan_1800", "plan_2000"],
  cereales_y_tuberculos: ["plan_1400", "plan_1800", "plan_2000"],
  moderados: ["plan_1400", "plan_1800", "plan_2000"],
  leguminosas: ["plan_1800", "plan_2000"],
  grasas: ["plan_1800", "plan_2000"],
  azucares: ["plan_1800", "plan_2000"],
};

export function tituloCategoria(clave: string): string {
  const encontrada = CATEGORIAS_ALIMENTO.find((c) => c.clave === clave);
  if (encontrada) return encontrada.nombre;
  return clave.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
}

export function obtenerAlimentosLocales(): AlimentoLocal[] {
  const raciones = datos.listas_de_raciones_alimentarias as Record<
    string,
    { alimento: string; racion: string }[]
  >;

  const lista: AlimentoLocal[] = [];

  for (const [clave, items] of Object.entries(raciones)) {
    const categoria = tituloCategoria(clave);
    const planes = PLANES_POR_CATEGORIA[clave] ?? [
      "plan_1400",
      "plan_1800",
      "plan_2000",
    ];

    for (const item of items) {
      lista.push({
        id: `${clave}-${item.alimento}`,
        nombre: item.alimento,
        racion: item.racion,
        categoria,
        claveCategoria: clave,
        calorias: 0,
        planes_permitidos: planes,
      });
    }
  }

  return lista;
}

export function agruparPorCategoria(
  alimentos: AlimentoLocal[]
): Record<string, AlimentoLocal[]> {
  const grupos: Record<string, AlimentoLocal[]> = {};
  for (const alimento of alimentos) {
    const clave = alimento.claveCategoria;
    if (!grupos[clave]) grupos[clave] = [];
    grupos[clave].push(alimento);
  }
  return grupos;
}
