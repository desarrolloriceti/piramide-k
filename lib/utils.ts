/**
 * Utilidades generales para Piramide K
 */

/**
 * Calcula el Índice de Masa Corporal (IMC)
 * @param peso - Peso en kilogramos
 * @param altura - Altura en metros
 * @returns IMC redondeado a 2 decimales
 */
export function calcularIMC(peso: number, altura: number): number {
  if (altura <= 0 || peso <= 0) {
    throw new Error("Peso y altura deben ser mayores a 0");
  }
  return Math.round((peso / (altura * altura)) * 100) / 100;
}

/**
 * Categoriza el IMC según OMS
 */
export function categoriaIMC(
  imc: number
): "Bajo peso" | "Normal" | "Sobrepeso" | "Obeso" {
  if (imc < 18.5) return "Bajo peso";
  if (imc < 25) return "Normal";
  if (imc < 30) return "Sobrepeso";
  return "Obeso";
}

/**
 * Calcula calorías recomendadas diarias (método Harris-Benedict)
 * @param peso - en kg
 * @param altura - en cm
 * @param edad - en años
 * @param genero - "hombre" o "mujer"
 * @param actividad - "sedentario", "ligero", "moderado", "intenso"
 */
export function calcularCaloriasDiarias(
  peso: number,
  altura: number,
  edad: number,
  genero: "hombre" | "mujer",
  actividad: "sedentario" | "ligero" | "moderado" | "intenso" = "moderado"
): number {
  let tmb: number;

  if (genero === "hombre") {
    tmb = 88.362 + 13.397 * peso + 4.799 * altura - 5.677 * edad;
  } else {
    tmb = 447.593 + 9.247 * peso + 3.098 * altura - 4.33 * edad;
  }

  const factores = {
    sedentario: 1.2,
    ligero: 1.375,
    moderado: 1.55,
    intenso: 1.725,
  };

  return Math.round(tmb * factores[actividad]);
}

/**
 * Distribución de macronutrientes (método IIFYM)
 * @param calorias - Calorías diarias
 * @param proporcion - "balanceada", "hipoproteinica", "hiperproteica"
 */
export function distribuirMacros(
  calorias: number,
  proporcion:
    | "balanceada"
    | "hipoproteinica"
    | "hiperproteica" = "balanceada"
): {
  proteinas: number;
  carbohidratos: number;
  grasas: number;
} {
  const macros = {
    balanceada: { proteinas: 0.3, carbohidratos: 0.45, grasas: 0.25 },
    hipoproteinica: { proteinas: 0.2, carbohidratos: 0.55, grasas: 0.25 },
    hiperproteica: { proteinas: 0.4, carbohidratos: 0.35, grasas: 0.25 },
  };

  const dist = macros[proporcion];

  return {
    proteinas: Math.round((calorias * dist.proteinas) / 4),
    carbohidratos: Math.round((calorias * dist.carbohidratos) / 4),
    grasas: Math.round((calorias * dist.grasas) / 9),
  };
}

/**
 * Formatea un número con decimales específicos
 */
export function formatearDecimales(numero: number, decimales: number = 2): string {
  return numero.toLocaleString("es-ES", {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  });
}

/**
 * Calcula el porcentaje de un valor respecto a un total
 */
export function calcularPorcentaje(valor: number, total: number): number {
  return total === 0 ? 0 : Math.round((valor / total) * 100);
}

/**
 * Categoriza alimentos por tipo
 */
export function categorizarAlimento(
  nombre: string
): "proteina" | "carbohidrato" | "grasa" | "fruta" | "verdura" | "otro" {
  const categorias = {
    proteina: [
      "pollo",
      "carne",
      "pescado",
      "huevo",
      "pavo",
      "res",
      "atún",
      "leche",
      "queso",
      "yogur",
      "tofu",
      "leguminosa",
      "frijol",
      "lenteja",
    ],
    carbohidrato: [
      "pan",
      "arroz",
      "pasta",
      "papa",
      "batata",
      "cereal",
      "avena",
      "trigo",
      "maíz",
    ],
    grasa: ["aceite", "manteca", "aguacate", "nuez", "almendra", "semilla"],
    fruta: [
      "manzana",
      "plátano",
      "naranja",
      "fruta",
      "cereza",
      "mora",
      "piña",
      "uva",
    ],
    verdura: [
      "brócoli",
      "lechuga",
      "tomate",
      "verdura",
      "vegetal",
      "zanahoria",
      "cebolla",
      "ajo",
      "espinaca",
    ],
  };

  const nombreLower = nombre.toLowerCase();

  for (const [cat, palabras] of Object.entries(categorias)) {
    if (palabras.some((p) => nombreLower.includes(p))) {
      return cat as keyof typeof categorias;
    }
  }

  return "otro";
}

/**
 * Genera un color basado en hash del string
 */
export function generarColor(texto: string): string {
  let hash = 0;
  for (let i = 0; i < texto.length; i++) {
    const char = texto.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }

  const colores = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#FFA07A",
    "#98D8C8",
    "#F7DC6F",
  ];
  return colores[Math.abs(hash) % colores.length];
}

/**
 * Valida un email
 */
export function validarEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * Calcula días transcurridos desde una fecha
 */
export function diasDesde(fecha: Date): number {
  const hoy = new Date();
  const diferencia = hoy.getTime() - fecha.getTime();
  return Math.floor(diferencia / (1000 * 60 * 60 * 24));
}
