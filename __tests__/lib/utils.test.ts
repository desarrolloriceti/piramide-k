/**
 * Tests para funciones de utilidad (lib/utils.ts)
 * Validar cálculos científicos
 */

import {
  calcularIMC,
  categoriaIMC,
  calcularCaloriasDiarias,
  distribuirMacros,
} from '@/lib/utils';

describe('Función calcularIMC', () => {
  it('debe calcular IMC correctamente', () => {
    // Caso 1: Peso normal
    // Fórmula: peso / (altura^2)
    // 70 / (1.75^2) = 70 / 3.0625 = 22.86
    expect(calcularIMC(70, 1.75)).toBe(22.86);
  });

  it('debe calcular IMC para diferentes valores', () => {
    expect(calcularIMC(50, 1.60)).toBe(19.53); // Bajo peso
    expect(calcularIMC(90, 1.70)).toBe(31.07); // Obeso
    expect(calcularIMC(60, 1.65)).toBe(22.04); // Normal
  });

  it('debe lanzar error si peso es 0 o negativo', () => {
    expect(() => calcularIMC(0, 1.75)).toThrow();
    expect(() => calcularIMC(-10, 1.75)).toThrow();
  });

  it('debe lanzar error si altura es 0 o negativa', () => {
    expect(() => calcularIMC(70, 0)).toThrow();
    expect(() => calcularIMC(70, -1)).toThrow();
  });
});

describe('Función categoriaIMC', () => {
  it('debe clasificar como Bajo peso', () => {
    expect(categoriaIMC(18.0)).toBe('Bajo peso');
    expect(categoriaIMC(17.5)).toBe('Bajo peso');
  });

  it('debe clasificar como Normal', () => {
    expect(categoriaIMC(18.5)).toBe('Normal');
    expect(categoriaIMC(22.86)).toBe('Normal');
    expect(categoriaIMC(24.9)).toBe('Normal');
  });

  it('debe clasificar como Sobrepeso', () => {
    expect(categoriaIMC(25.0)).toBe('Sobrepeso');
    expect(categoriaIMC(27.5)).toBe('Sobrepeso');
    expect(categoriaIMC(29.9)).toBe('Sobrepeso');
  });

  it('debe clasificar como Obeso', () => {
    expect(categoriaIMC(30.0)).toBe('Obeso');
    expect(categoriaIMC(35.0)).toBe('Obeso');
    expect(categoriaIMC(50.0)).toBe('Obeso');
  });
});

describe('Función calcularCaloriasDiarias (Harris-Benedict)', () => {
  it('debe calcular calorías para hombre', () => {
    // Hombre: 70kg, 175cm, 30 años, moderado (1.55)
    // TMB = 88.362 + (13.397 × 70) + (4.799 × 175) - (5.677 × 30)
    // TMB = 88.362 + 937.79 + 839.825 - 170.31 = 1695.667
    // Calorías = 1695.667 × 1.55 ≈ 2628
    const calorias = calcularCaloriasDiarias(70, 175, 30, 'hombre', 'moderado');
    expect(calorias).toBeGreaterThan(2500);
    expect(calorias).toBeLessThan(2700);
  });

  it('debe calcular calorías para mujer', () => {
    // Mujer: 60kg, 165cm, 25 años, moderado
    // TMB = 447.593 + (9.247 × 60) + (3.098 × 165) - (4.33 × 25)
    // TMB = 447.593 + 554.82 + 511.17 - 108.25 = 1405.333
    // Calorías = 1405.333 × 1.55 ≈ 2178
    const calorias = calcularCaloriasDiarias(60, 165, 25, 'mujer', 'moderado');
    expect(calorias).toBeGreaterThan(2000);
    expect(calorias).toBeLessThan(2300);
  });

  it('debe aplicar factor sedentario (1.2)', () => {
    const calorias1 = calcularCaloriasDiarias(70, 175, 30, 'hombre', 'sedentario');
    const calorias2 = calcularCaloriasDiarias(70, 175, 30, 'hombre', 'moderado');
    expect(calorias1).toBeLessThan(calorias2);
  });

  it('debe aplicar factor intenso (1.725)', () => {
    const caloriasModerado = calcularCaloriasDiarias(70, 175, 30, 'hombre', 'moderado');
    const caloriasIntenso = calcularCaloriasDiarias(70, 175, 30, 'hombre', 'intenso');
    expect(caloriasIntenso).toBeGreaterThan(caloriasModerado);
  });
});

describe('Función distribuirMacros', () => {
  it('debe distribuir macros en proporción balanceada', () => {
    // Balanceada: 30% proteína (4kcal/g), 45% carbos (4kcal/g), 25% grasas (9kcal/g)
    // 2000 kcal:
    // Proteína: (2000 × 0.30) / 4 = 150g
    // Carbos: (2000 × 0.45) / 4 = 225g
    // Grasas: (2000 × 0.25) / 9 ≈ 56g
    const macros = distribuirMacros(2000, 'balanceada');

    expect(macros.proteinas).toBe(150);
    expect(macros.carbohidratos).toBe(225);
    expect(macros.grasas).toBe(56);
  });

  it('debe distribuir macros en proporción hipoproteinica', () => {
    // 20% proteína, 55% carbos, 25% grasas
    const macros = distribuirMacros(2000, 'hipoproteinica');

    expect(macros.proteinas).toBe(100);
    expect(macros.carbohidratos).toBe(275);
    expect(macros.grasas).toBe(56);
  });

  it('debe distribuir macros en proporción hiperproteica', () => {
    // 40% proteína, 35% carbos, 25% grasas
    const macros = distribuirMacros(2000, 'hiperproteica');

    expect(macros.proteinas).toBe(200);
    expect(macros.carbohidratos).toBe(175);
    expect(macros.grasas).toBe(56);
  });

  it('debe devolver valores redondeados', () => {
    const macros = distribuirMacros(1500, 'balanceada');

    // Verificar que son números enteros
    expect(Number.isInteger(macros.proteinas)).toBe(true);
    expect(Number.isInteger(macros.carbohidratos)).toBe(true);
    expect(Number.isInteger(macros.grasas)).toBe(true);
  });
});

describe('Integración: Flujo completo', () => {
  it('debe calcular un plan nutricional completo', () => {
    // Caso: Hombre, 70kg, 1.75m, 30 años, actividad moderada
    const imc = calcularIMC(70, 1.75);
    const categoria = categoriaIMC(imc);
    const calorias = calcularCaloriasDiarias(70, 175, 30, 'hombre', 'moderado');
    const macros = distribuirMacros(calorias, 'balanceada');

    expect(imc).toBe(22.86);
    expect(categoria).toBe('Normal');
    expect(calorias).toBeGreaterThan(2500);
    expect(macros.proteinas).toBeGreaterThan(0);
    expect(macros.carbohidratos).toBeGreaterThan(0);
    expect(macros.grasas).toBeGreaterThan(0);
  });
});
