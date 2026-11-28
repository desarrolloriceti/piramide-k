import { obtenerAlimentosLocales } from "@/lib/alimentos-locales";
import {
  describirItem,
  favoritosSuficientes,
  generarMenuSemanal,
  planDesdeCalorias,
  type PlanCalorico,
} from "@/lib/menu";

function favoritosMinimos() {
  const catalogo = obtenerAlimentosLocales();
  const porCategoria: Record<string, typeof catalogo> = {};
  for (const alimento of catalogo) {
    if (!porCategoria[alimento.claveCategoria]) {
      porCategoria[alimento.claveCategoria] = [];
    }
    porCategoria[alimento.claveCategoria].push(alimento);
  }

  return {
    catalogo,
    favoritos: {
      cereales_y_tuberculos: porCategoria.cereales_y_tuberculos.slice(0, 3),
      verduras: porCategoria.verduras.slice(0, 3),
      frutas: porCategoria.frutas.slice(0, 3),
      productos_de_origen_animal: porCategoria.productos_de_origen_animal.slice(
        0,
        3
      ),
      leche: porCategoria.leche.slice(0, 2),
      leguminosas: porCategoria.leguminosas.slice(0, 2),
      grasas: porCategoria.grasas.slice(0, 2),
    },
  };
}

describe("planDesdeCalorias", () => {
  it("asigna 1400, 1800 o 2000 según las calorías", () => {
    expect(planDesdeCalorias(1400)).toBe("plan_1400");
    expect(planDesdeCalorias(1750)).toBe("plan_1800");
    expect(planDesdeCalorias(2100)).toBe("plan_2000");
  });
});

describe("favoritosSuficientes", () => {
  it("pide el mínimo de categorías esenciales", () => {
    const resultado = favoritosSuficientes({});
    expect(resultado.ok).toBe(false);
    expect(resultado.faltantes.length).toBeGreaterThan(0);
  });

  it("acepta una selección mínima completa", () => {
    const { favoritos } = favoritosMinimos();
    expect(favoritosSuficientes(favoritos).ok).toBe(true);
  });
});

describe("generarMenuSemanal", () => {
  const planes: PlanCalorico[] = ["plan_1400", "plan_1800", "plan_2000"];

  it.each(planes)(
    "genera 7 días con 5 tiempos para %s",
    (plan) => {
      const { catalogo, favoritos } = favoritosMinimos();
      const menu = generarMenuSemanal(plan, favoritos, catalogo);

      expect(menu).toHaveLength(7);
      for (const dia of menu) {
        expect(dia.tiempos.map((t) => t.tipo)).toEqual([
          "desayuno",
          "colacion_manana",
          "comida",
          "colacion_tarde",
          "cena",
        ]);
        for (const tiempo of dia.tiempos) {
          expect(tiempo.items.length).toBeGreaterThan(0);
        }
      }
    }
  );

  it("usa alimentos de la selección del usuario", () => {
    const { catalogo, favoritos } = favoritosMinimos();
    const idsPermitidos = new Set(
      Object.values(favoritos)
        .flat()
        .map((a) => a.id)
    );
    const menu = generarMenuSemanal("plan_1800", favoritos, catalogo);

    const idsUsados = menu
      .flatMap((d) => d.tiempos)
      .flatMap((t) => t.items)
      .filter((item) => item.alimento.claveCategoria !== "moderados")
      .map((item) => item.alimento.id);

    for (const id of idsUsados) {
      expect(idsPermitidos.has(id)).toBe(true);
    }
  });
});

describe("describirItem", () => {
  it("incluye la ración del alimento", () => {
    const alimento = obtenerAlimentosLocales()[0];
    expect(describirItem(alimento, 1)).toContain(alimento.racion);
    expect(describirItem(alimento, 2)).toContain("2 raciones");
  });
});
