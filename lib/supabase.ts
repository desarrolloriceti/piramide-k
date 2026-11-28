import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const supabaseConfigurado = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-anon-key"
);

// Tipos para la base de datos
export interface Alimento {
  id: string;
  nombre: string;
  descripcion: string;
  calorias: number;
  proteinas: number;
  carbohidratos: number;
  grasas: number;
  fibra: number;
  categoria: string;
  unidad: string;
  created_at: string;
  updated_at: string;
}

export interface Plan {
  id: string;
  user_id: string;
  nombre: string;
  descripcion: string;
  objetivo: string;
  calorias_diarias: number;
  dias_semana: number;
  created_at: string;
  updated_at: string;
}

export interface Comida {
  id: string;
  plan_id: string;
  alimento_id: string;
  cantidad: number;
  tipo: "desayuno" | "almuerzo" | "cena" | "snack";
  dia: number;
  created_at: string;
}

// Funciones helper para operaciones comunes

export async function obtenerAlimentos() {
  const { data, error } = await supabase
    .from("alimentos")
    .select("*")
    .order("nombre");

  if (error) {
    console.error("Error al obtener alimentos:", error);
    return [];
  }
  return data as Alimento[];
}

export async function obtenerAlimentoPorId(id: string) {
  const { data, error } = await supabase
    .from("alimentos")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error al obtener alimento:", error);
    return null;
  }
  return data as Alimento;
}

export async function buscarAlimentos(query: string) {
  const { data, error } = await supabase
    .from("alimentos")
    .select("*")
    .ilike("nombre", `%${query}%`)
    .order("nombre");

  if (error) {
    console.error("Error al buscar alimentos:", error);
    return [];
  }
  return data as Alimento[];
}

export async function obtenerAlimentosPorCategoria(categoria: string) {
  const { data, error } = await supabase
    .from("alimentos")
    .select("*")
    .eq("categoria", categoria)
    .order("nombre");

  if (error) {
    console.error("Error al obtener alimentos por categoría:", error);
    return [];
  }
  return data as Alimento[];
}
