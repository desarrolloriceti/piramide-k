'use client';

import { useState } from 'react';
import { calcularIMC, categoriaIMC, calcularCaloriasDiarias, distribuirMacros } from '@/lib/utils';
import ResultadoIMC from './ResultadoIMC';

interface DatosCalculadora {
  peso: number | '';
  altura: number | '';
  sexo: 'hombre' | 'mujer' | '';
  edad: number | '';
  actividad: 'sedentario' | 'ligero' | 'moderado' | 'intenso';
}

interface ResultadoCalculo {
  imc: number;
  categoria: 'Bajo peso' | 'Normal' | 'Sobrepeso' | 'Obeso';
  calorias: number;
  macros: {
    proteinas: number;
    carbohidratos: number;
    grasas: number;
  };
}

export default function CalculadoraIMC() {
  const [datos, setDatos] = useState<DatosCalculadora>({
    peso: '',
    altura: '',
    sexo: '',
    edad: '',
    actividad: 'moderado',
  });

  const [resultado, setResultado] = useState<ResultadoCalculo | null>(null);
  const [error, setError] = useState<string>('');
  const [cargando, setCargando] = useState(false);

  const validarDatos = (): boolean => {
    setError('');

    if (!datos.peso || datos.peso <= 0) {
      setError('Ingresa un peso válido (mayor a 0)');
      return false;
    }

    if (!datos.altura || datos.altura <= 0) {
      setError('Ingresa una altura válida (mayor a 0)');
      return false;
    }

    if (!datos.sexo) {
      setError('Selecciona tu género');
      return false;
    }

    if (!datos.edad || datos.edad < 1 || datos.edad > 120) {
      setError('Ingresa una edad válida (1-120)');
      return false;
    }

    return true;
  };

  const handleCalcular = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validarDatos()) {
      return;
    }

    try {
      setCargando(true);

      // Calcular IMC
      const imcCalculado = calcularIMC(datos.peso as number, datos.altura as number);
      const categImC = categoriaIMC(imcCalculado);

      // Calcular calorías diarias
      const caloriasCalculadas = calcularCaloriasDiarias(
        datos.peso as number,
        (datos.altura as number) * 100, // convertir a cm
        datos.edad as number,
        datos.sexo as 'hombre' | 'mujer',
        datos.actividad
      );

      // Distribuir macronutrientes
      const macrosCalculados = distribuirMacros(caloriasCalculadas, 'balanceada');

      setResultado({
        imc: imcCalculado,
        categoria: categImC,
        calorias: caloriasCalculadas,
        macros: macrosCalculados,
      });

      setError('');
    } catch (err) {
      setError('Error al calcular. Intenta de nuevo.');
      console.error('Error en cálculo:', err);
    } finally {
      setCargando(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setDatos((prev) => ({
      ...prev,
      [name]:
        name === 'peso' || name === 'altura' || name === 'edad'
          ? value === ''
            ? ''
            : parseFloat(value)
          : value,
    }));
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Calculadora de IMC
        </h2>
        <p className="text-gray-600 mb-6">
          Ingresa tus datos para calcular tu Índice de Masa Corporal y recibir
          un plan nutricional personalizado.
        </p>

        <form onSubmit={handleCalcular} className="space-y-6">
          {/* Peso */}
          <div>
            <label htmlFor="peso" className="block text-sm font-semibold text-gray-700 mb-2">
              Peso (kg)
            </label>
            <input
              type="number"
              id="peso"
              name="peso"
              value={datos.peso}
              onChange={handleChange}
              placeholder="Ej: 75"
              min="1"
              step="0.1"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
            />
          </div>

          {/* Altura */}
          <div>
            <label htmlFor="altura" className="block text-sm font-semibold text-gray-700 mb-2">
              Altura (metros)
            </label>
            <input
              type="number"
              id="altura"
              name="altura"
              value={datos.altura}
              onChange={handleChange}
              placeholder="Ej: 1.75"
              min="0.5"
              max="2.5"
              step="0.01"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
            />
          </div>

          {/* Edad */}
          <div>
            <label htmlFor="edad" className="block text-sm font-semibold text-gray-700 mb-2">
              Edad (años)
            </label>
            <input
              type="number"
              id="edad"
              name="edad"
              value={datos.edad}
              onChange={handleChange}
              placeholder="Ej: 30"
              min="1"
              max="120"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
            />
          </div>

          {/* Género */}
          <div>
            <label htmlFor="sexo" className="block text-sm font-semibold text-gray-700 mb-2">
              Género
            </label>
            <select
              id="sexo"
              name="sexo"
              value={datos.sexo}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
            >
              <option value="">Selecciona...</option>
              <option value="hombre">Hombre</option>
              <option value="mujer">Mujer</option>
            </select>
          </div>

          {/* Actividad */}
          <div>
            <label htmlFor="actividad" className="block text-sm font-semibold text-gray-700 mb-2">
              Nivel de Actividad
            </label>
            <select
              id="actividad"
              name="actividad"
              value={datos.actividad}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none"
            >
              <option value="sedentario">Sedentario (poco o sin ejercicio)</option>
              <option value="ligero">Ligero (1-3 días/semana)</option>
              <option value="moderado">Moderado (3-5 días/semana)</option>
              <option value="intenso">Intenso (6-7 días/semana)</option>
            </select>
          </div>

          {/* Error */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 font-medium">❌ {error}</p>
            </div>
          )}

          {/* Botón */}
          <button
            type="submit"
            disabled={cargando}
            className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {cargando ? '⏳ Calculando...' : '📊 Calcular IMC'}
          </button>
        </form>

        {/* Resultado */}
        {resultado && (
          <div className="mt-8 pt-8 border-t-2 border-gray-200">
            <ResultadoIMC
              resultado={resultado}
              datosUsuario={{
                peso: datos.peso as number,
                altura: datos.altura as number,
                sexo: datos.sexo as 'hombre' | 'mujer',
                edad: datos.edad as number,
                actividad: datos.actividad,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
