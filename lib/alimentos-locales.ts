import datos from "@/data/alimentos.json";

export interface AlimentoLocal {
  id: string;
  nombre: string;
  racion: string;
  categoria: string;
  calorias: number;
  planes_permitidos: string[];
}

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

function tituloCategoria(clave: string): string {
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
        calorias: 0,
        planes_permitidos: planes,
      });
    }
  }

  return lista;
}
