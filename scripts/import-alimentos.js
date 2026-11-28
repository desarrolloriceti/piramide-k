/**
 * Script para importar alimentos desde JSON a Supabase
 * Uso: node scripts/import-alimentos.js
 * 
 * Nota: Usa NEXT_PUBLIC_SUPABASE_ANON_KEY de .env.local
 * No necesita credenciales sensibles
 */

import { createClient } from "@supabase/supabase-js";
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";
import { config } from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Cargar .env.local desde la raíz del proyecto (ruta absoluta)
config({ path: path.join(__dirname, "..", ".env.local") });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Error: Variables de entorno no configuradas");
  console.error("");
  console.error("Verifica que .env.local exista con:");
  console.error("  NEXT_PUBLIC_SUPABASE_URL=https://...");
  console.error("  NEXT_PUBLIC_SUPABASE_ANON_KEY=...");
  console.error("");
  console.error("O copia desde .env.local.example:");
  console.error("  cp .env.local.example .env.local");
  console.error("");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function importarAlimentos() {
  try {
    console.log("🚀 Iniciando importación de alimentos...\n");

    // Leer archivo JSON
    const jsonPath = path.join(__dirname, "../data/alimentos.json");
    const datosJson = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));

    const racionesAlimentarias = datosJson.listas_de_raciones_alimentarias;
    let alimentosImportados = 0;
    let alimentosExistentes = 0;
    let errores = 0;

    // Procesar cada categoría
    for (const [categoria, alimentos] of Object.entries(racionesAlimentarias)) {
      console.log(`📂 Procesando categoría: ${categoria.toUpperCase()}`);

      for (const item of alimentos) {
        try {
          // Verificar si el alimento ya existe
          const { data: existente, error: errorCheck } = await supabase
            .from("alimentos")
            .select("id")
            .eq("nombre", item.alimento)
            .maybeSingle();

          if (existente) {
            console.log(`  ⏭️  ${item.alimento} - Ya existe`);
            alimentosExistentes++;
            continue;
          }

          if (errorCheck && errorCheck.code !== "PGRST116") {
            throw errorCheck;
          }

          // Determinar planes permitidos según categoría
          let planesPermitidos = ["plan_1400", "plan_1800", "plan_2000"];
          
          if (categoria === "verduras" || categoria === "frutas") {
            planesPermitidos = ["plan_1400", "plan_1800", "plan_2000"];
          } else if (categoria === "productos_de_origen_animal") {
            planesPermitidos = ["plan_1400", "plan_1800", "plan_2000"];
          } else if (categoria === "leguminosas") {
            planesPermitidos = ["plan_1800", "plan_2000"];
          } else if (categoria === "grasas" || categoria === "azucares") {
            planesPermitidos = ["plan_1800", "plan_2000"];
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
                calorias: 0,
                proteinas: 0,
                carbohidratos: 0,
                grasas: 0,
                fibra: 0,
                planes_permitidos: planesPermitidos,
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
            `  ❌ Error inesperado con ${item.alimento}: ${err.message}`
          );
          errores++;
        }
      }

      console.log("");
    }

    console.log("═══════════════════════════════════════════════════════");
    console.log(`✅ Importación completada`);
    console.log(`   ✅ Nuevos alimentos: ${alimentosImportados}`);
    console.log(`   ⏭️  Ya existentes: ${alimentosExistentes}`);
    console.log(`   ❌ Errores: ${errores}`);
    console.log("═══════════════════════════════════════════════════════\n");

    // Verificar total en base de datos
    const { count, error: countError } = await supabase
      .from("alimentos")
      .select("*", { count: "exact", head: true });

    if (!countError) {
      console.log(`📊 Total de alimentos en Supabase: ${count}`);
    }

    console.log(
      "\n💡 Nota: Los valores nutricionales (calorías, proteínas, etc.)"
    );
    console.log(
      "   están en 0 y deben actualizarse manualmente en Supabase."
    );
    console.log(
      "   Accede a: https://app.supabase.com > Project > Table Editor > alimentos\n"
    );
  } catch (error) {
    console.error("❌ Error fatal:", error);
    process.exit(1);
  }
}

importarAlimentos();
