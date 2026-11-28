#!/usr/bin/env node

/**
 * verify-env.js
 * Verifica que las variables de entorno estén configuradas correctamente
 * Uso: npm run verify:env o node scripts/verify-env.js
 */

import { config } from "dotenv";
import * as path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Cargar .env.local desde la raíz del proyecto (ruta absoluta)
config({ path: path.join(__dirname, "..", ".env.local") });

console.log("\n🔍 Verificando variables de entorno...\n");

const checks = [
  {
    name: "NEXT_PUBLIC_SUPABASE_URL",
    value: process.env.NEXT_PUBLIC_SUPABASE_URL,
    required: true,
    description: "URL del proyecto Supabase",
  },
  {
    name: "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    value: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    required: true,
    description: "Clave pública anon de Supabase",
  },
  {
    name: "SUPABASE_SERVICE_ROLE_KEY",
    value: process.env.SUPABASE_SERVICE_ROLE_KEY,
    required: false,
    description: "Clave privada (opcional, solo para dev)",
  },
];

let allOk = true;

checks.forEach((check) => {
  const hasValue = !!check.value;
  const icon = hasValue ? "✅" : check.required ? "❌" : "⚠️";
  const status = hasValue ? "Configurada" : check.required ? "FALTA" : "No configurada (opcional)";

  console.log(`${icon} ${check.name}`);
  console.log(`   ${check.description}`);
  console.log(`   Estado: ${status}\n`);

  if (check.required && !hasValue) {
    allOk = false;
  }
});

if (allOk) {
  console.log("✅ ¡Todas las variables obligatorias están configuradas!\n");
  console.log("📌 Para ejecutar scripts:");
  console.log("   npm run import:alimentos\n");
  process.exit(0);
} else {
  console.log("❌ Faltan variables de entorno requeridas\n");
  console.log("📌 Para configurar:");
  console.log("   cp .env.local.example .env.local");
  console.log("   # Edita .env.local con tus credenciales de Supabase\n");
  console.log("🔗 Dónde obtener las credenciales:");
  console.log("   1. Ve a: https://app.supabase.com");
  console.log("   2. Selecciona tu proyecto");
  console.log("   3. Ve a Settings → API");
  console.log("   4. Copia Project URL y anon key\n");
  process.exit(1);
}
