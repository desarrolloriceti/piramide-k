/**
 * Script para importar alimentos desde JSON a Supabase
 * Uso: npx ts-node scripts/import-alimentos.ts
 */

import { createClient } from "@supabase/supabase-js";
import * as fs from "fs";
import * as path from "path";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Error: Variables de entorno no configuradas");
  console.error("NEXT_PUBLIC_SUPABASE_URL:", supabaseUrl ? "✓" : "✗");
  console.error("SUPABASE_SERVICE_ROLE_KEY:", supabaseKey ? "✓" : "✗");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

interface AlimentoRacion {
  alimento: string;
  racion: string;
}

interface DatosJSON {
  listas_de_raciones_alimentarias: {
    [key: string]: AlimentoRacion[];
  };
}

async function importarAlimentos() {
  try {
    console.log("🚀 Iniciando importación de alimentos...\n");

    // Leer archivo JSON
    const jsonPath = path.join(__dirname, "../data/alimentos.json");
    const datosJson = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as DatosJSON;

    const racionesAlimentarias = datosJson.listas_de_raciones_alimentarias;
    let alimentosImportados = 0;
    let errores = 0;

    // Procesar cada categoría
    for (const [categoria, alimentos] of Object.entries(racionesAlimentarias)) {
      console.log(`📂 Procesando categoría: ${categoria.toUpperCase()}`);

      for (const item of alimentos) {
        try {
          // Verificar si el alimento ya existe
          const { data: existente } = await supabase
            .from("alimentos")
            .select("id")
            .eq("nombre", item.alimento)
            .single();

          if (existente) {
            console.log(`  ⏭️  ${item.alimento} - Ya existe`);
            continue;
          }

          // Insertar nuevo alimento
          const { data, error } = await supabase
            .from("alimentos")
            .insert([
              {
                nombre: item.alimento,
                racion: item.racion,
                categoria: categoria
                  .replace(/_/g, " ")
                  .replace(/\b\w/g, (l) => l.toUpperCase()),
                descripcion: `${item.alimento} - Porción: ${item.racion}`,
                // Estos campos los puedes actualizar manualmente o desde Supabase
                calorias: 0,
                proteinas: 0,
                carbohidratos: 0,
                grasas: 0,
                fibra: 0,
              },
            ])
            .select();

          if (error) {
            console.log(`  ❌ Error al insertar ${item.alimento}: ${error.message}`);
            errores++;
          } else {
            console.log(`  ✅ ${item.alimento}`);
            alimentosImportados++;
          }
        } catch (err) {
          console.log(
            `  ❌ Error inesperado con ${item.alimento}: ${err}`
          );
          errores++;
        }
      }

      console.log("");
    }

    console.log("═══════════════════════════════════════════════════════");
    console.log(`✅ Importación completada`);
    console.log(`   Alimentos importados: ${alimentosImportados}`);
    console.log(`   Errores: ${errores}`);
    console.log("═══════════════════════════════════════════════════════\n");

    // Verificar total en base de datos
    const { count } = await supabase
      .from("alimentos")
      .select("*", { count: "exact" });

    console.log(`📊 Total de alimentos en Supabase: ${count}`);
    console.log(
      "\n💡 Nota: Los valores nutricionales (calorías, proteínas, etc.)"
    );
    console.log("   están en 0 y deben actualizarse manualmente en Supabase.\n");
  } catch (error) {
    console.error("❌ Error fatal:", error);
    process.exit(1);
  }
}

importarAlimentos();
