import { NextRequest, NextResponse } from "next/server";
import { obtenerAlimentos, buscarAlimentos } from "@/lib/supabase";

/**
 * GET /api/alimentos
 * Obtiene lista de alimentos con soporte para búsqueda
 *
 * Query Parameters:
 * - q: string - búsqueda por nombre (opcional)
 * - categoria: string - filtrar por categoría (opcional)
 * - limit: number - límite de resultados (opcional, default 100)
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get("q");
    const limit = searchParams.get("limit");

    if (query) {
      // Si hay búsqueda, usar función de búsqueda
      const resultados = await buscarAlimentos(query);
      return NextResponse.json(
        {
          success: true,
          data: resultados,
          count: resultados.length,
        },
        { status: 200 }
      );
    } else {
      // Si no hay búsqueda, obtener todos
      const alimentos = await obtenerAlimentos();

      // Aplicar límite si se especifica
      const limiteNum = limit ? parseInt(limit) : 100;
      const datos = alimentos.slice(0, limiteNum);

      return NextResponse.json(
        {
          success: true,
          data: datos,
          count: datos.length,
          total: alimentos.length,
        },
        { status: 200 }
      );
    }
  } catch (error) {
    console.error("Error en GET /api/alimentos:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error al obtener alimentos",
        message: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}

/**
 * POST /api/alimentos
 * Crea un nuevo alimento
 * Requiere autenticación de admin
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validaciones básicas
    if (!body.nombre) {
      return NextResponse.json(
        { success: false, error: "El nombre es requerido" },
        { status: 400 }
      );
    }

    if (!body.calorias || body.calorias < 0) {
      return NextResponse.json(
        { success: false, error: "Las calorías son requeridas y deben ser >= 0" },
        { status: 400 }
      );
    }

    // TODO: Implementar autenticación de admin
    // const user = await verificarAdmin(request);

    // TODO: Implementar inserción en base de datos
    // const { data, error } = await supabase
    //   .from("alimentos")
    //   .insert([body])
    //   .select();

    return NextResponse.json(
      {
        success: true,
        message: "Funcionalidad de creación en desarrollo",
        // data: data?.[0],
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error en POST /api/alimentos:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error al crear alimento",
        message: error instanceof Error ? error.message : "Error desconocido",
      },
      { status: 500 }
    );
  }
}
