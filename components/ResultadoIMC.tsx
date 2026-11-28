'use client';

import { useState } from 'react';
import ListaAlimentos from './ListaAlimentos';
import GuardarRegistro from './GuardarRegistro';

interface ResultadoIMC {
  imc: number;
  categoria: 'Bajo peso' | 'Normal' | 'Sobrepeso' | 'Obeso';
  calorias: number;
  macros: {
    proteinas: number;
    carbohidratos: number;
    grasas: number;
  };
}

interface DatosUsuario {
  peso: number;
  altura: number;
  sexo: 'hombre' | 'mujer';
  edad: number;
  actividad: string;
}

interface Props {
  resultado: ResultadoIMC;
  datosUsuario: DatosUsuario;
}

export default function ResultadoIMC({ resultado, datosUsuario }: Props) {
  const [mostrarAlimentos, setMostrarAlimentos] = useState(false);
  const [mostrarGuardar, setMostrarGuardar] = useState(false);

  // Determinar color y emoji según categoría
  const getColorYEmoji = (categoria: string) => {
    switch (categoria) {
      case 'Bajo peso':
        return { color: 'blue', emoji: '📉', recomendacion: 'Aumentar peso de forma saludable' };
      case 'Normal':
        return { color: 'green', emoji: '✅', recomendacion: 'Mantener peso actual' };
      case 'Sobrepeso':
        return { color: 'yellow', emoji: '⚠️', recomendacion: 'Reducir peso moderadamente' };
      case 'Obeso':
        return { color: 'red', emoji: '🚨', recomendacion: 'Consulta con un profesional' };
      default:
        return { color: 'gray', emoji: '❓', recomendacion: '' };
    }
  };

  // Determinar plan según calorías
  const getPlan = () => {
    if (resultado.calorias <= 1400) return 'plan_1400';
    if (resultado.calorias <= 1800) return 'plan_1800';
    return 'plan_2000';
  };

  const { color, emoji, recomendacion } = getColorYEmoji(resultado.categoria);
  const plan = getPlan();

  const colorClasses = {
    blue: 'bg-blue-50 border-blue-300 text-blue-900',
    green: 'bg-green-50 border-green-300 text-green-900',
    yellow: 'bg-yellow-50 border-yellow-300 text-yellow-900',
    red: 'bg-red-50 border-red-300 text-red-900',
    gray: 'bg-gray-50 border-gray-300 text-gray-900',
  };

  const textColorClasses = {
    blue: 'text-blue-700',
    green: 'text-green-700',
    yellow: 'text-yellow-700',
    red: 'text-red-700',
    gray: 'text-gray-700',
  };

  return (
    <div className="space-y-6">
      {/* Resultado Principal */}
      <div className={`p-6 border-2 rounded-lg ${colorClasses[color as keyof typeof colorClasses]}`}>
        <h3 className="text-2xl font-bold mb-4">
          {emoji} Tu Resultado de IMC
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* IMC */}
          <div className="bg-white rounded p-4 text-center">
            <p className="text-gray-600 text-sm">IMC</p>
            <p className="text-3xl font-bold text-blue-600">{resultado.imc.toFixed(1)}</p>
          </div>

          {/* Categoría */}
          <div className="bg-white rounded p-4 text-center">
            <p className="text-gray-600 text-sm">Categoría</p>
            <p className="text-xl font-bold">{resultado.categoria}</p>
          </div>

          {/* Plan */}
          <div className="bg-white rounded p-4 text-center">
            <p className="text-gray-600 text-sm">Plan Recomendado</p>
            <p className="text-xl font-bold text-blue-600">{plan.replace('_', ' ').toUpperCase()}</p>
          </div>
        </div>

        <p className={`mt-4 text-lg font-semibold ${textColorClasses[color as keyof typeof textColorClasses]}`}>
          {recomendacion}
        </p>
      </div>

      {/* Plan Calórico Recomendado */}
      <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">📋 Plan Calórico Recomendado</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Calorías */}
          <div className="bg-white rounded-lg p-4">
            <p className="text-gray-600 text-sm mb-1">Calorías Diarias</p>
            <p className="text-4xl font-bold text-blue-600">{resultado.calorias}</p>
            <p className="text-xs text-gray-500 mt-2">kcal/día</p>
          </div>

          {/* Resumen */}
          <div className="bg-white rounded-lg p-4">
            <p className="text-gray-600 text-sm mb-2">Tu Perfil</p>
            <ul className="text-sm space-y-1 text-gray-700">
              <li>
                <strong>Peso:</strong> {datosUsuario.peso} kg
              </li>
              <li>
                <strong>Altura:</strong> {datosUsuario.altura} m
              </li>
              <li>
                <strong>Edad:</strong> {datosUsuario.edad} años
              </li>
              <li>
                <strong>Género:</strong> {datosUsuario.sexo === 'hombre' ? 'Masculino' : 'Femenino'}
              </li>
            </ul>
          </div>
        </div>

        {/* Distribución de Macronutrientes */}
        <div className="bg-white rounded-lg p-4">
          <h4 className="font-bold text-gray-900 mb-4">Distribución de Macronutrientes</h4>

          <div className="space-y-3">
            {/* Proteínas */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-semibold text-red-600">Proteínas</span>
                <span className="text-sm font-bold">{resultado.macros.proteinas}g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-red-500 h-2 rounded-full"
                  style={{
                    width: `${(resultado.macros.proteinas * 4 / resultado.calorias) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Carbohidratos */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-semibold text-yellow-600">Carbohidratos</span>
                <span className="text-sm font-bold">{resultado.macros.carbohidratos}g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-yellow-500 h-2 rounded-full"
                  style={{
                    width: `${(resultado.macros.carbohidratos * 4 / resultado.calorias) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Grasas */}
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-semibold text-orange-600">Grasas</span>
                <span className="text-sm font-bold">{resultado.macros.grasas}g</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-orange-500 h-2 rounded-full"
                  style={{
                    width: `${(resultado.macros.grasas * 9 / resultado.calorias) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            Basado en proporción balanceada (30% proteínas, 45% carbohidratos, 25% grasas)
          </p>
        </div>
      </div>

      {/* Botones de Acción */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => setMostrarAlimentos(!mostrarAlimentos)}
          className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
        >
          🥗 {mostrarAlimentos ? 'Ocultar' : 'Ver'} Alimentos Permitidos
        </button>

        <button
          onClick={() => setMostrarGuardar(!mostrarGuardar)}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
        >
          💾 {mostrarGuardar ? 'Ocultar' : 'Guardar'} Registro
        </button>
      </div>

      {/* Lista de Alimentos */}
      {mostrarAlimentos && (
        <div className="mt-6 pt-6 border-t-2 border-gray-200">
          <ListaAlimentos plan={plan} />
        </div>
      )}

      {/* Guardar Registro */}
      {mostrarGuardar && (
        <div className="mt-6 pt-6 border-t-2 border-gray-200">
          <GuardarRegistro
            resultado={resultado}
            datosUsuario={datosUsuario}
            plan={plan}
            onGuardar={() => setMostrarGuardar(false)}
          />
        </div>
      )}
    </div>
  );
}
