'use client';

import { useEffect, useState } from 'react';
import { supabase, supabaseConfigurado } from '@/lib/supabase';
import { obtenerAlimentosLocales } from '@/lib/alimentos-locales';

interface Alimento {
  id: string;
  nombre: string;
  racion: string;
  categoria: string;
  calorias: number;
  planes_permitidos?: string[];
}

interface Props {
  plan: 'plan_1400' | 'plan_1800' | 'plan_2000';
}

export default function ListaAlimentos({ plan }: Props) {
  const [alimentos, setAlimentos] = useState<Alimento[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string>('');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState<string>('');
  const [categorias, setCategorias] = useState<string[]>([]);

  useEffect(() => {
    cargarAlimentos();
  }, [plan]);

  const aplicarLista = (lista: Alimento[]) => {
    const alimentosFiltrados = lista.filter((alimento: any) => {
      if (!alimento.planes_permitidos || alimento.planes_permitidos.length === 0) {
        return true;
      }
      return alimento.planes_permitidos.includes(plan);
    });

    setAlimentos(alimentosFiltrados);
    const cats = Array.from(
      new Set(alimentosFiltrados.map((a) => a.categoria))
    );
    setCategorias(cats);
    if (cats.length > 0) {
      setCategoriaSeleccionada(cats[0]);
    }
  };

  const cargarAlimentos = async () => {
    try {
      setCargando(true);
      setError('');

      if (supabaseConfigurado) {
        const { data, error: dbError } = await supabase
          .from('alimentos')
          .select('*')
          .order('categoria', { ascending: true })
          .order('nombre', { ascending: true });

        if (!dbError && data && data.length > 0) {
          aplicarLista(data as Alimento[]);
          return;
        }
      }

      aplicarLista(obtenerAlimentosLocales() as Alimento[]);
    } catch (err) {
      console.error('Error:', err);
      aplicarLista(obtenerAlimentosLocales() as Alimento[]);
    } finally {
      setCargando(false);
    }
  };

  if (cargando) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">⏳ Cargando alimentos permitidos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-800">❌ {error}</p>
      </div>
    );
  }

  if (alimentos.length === 0) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800">⚠️ No hay alimentos disponibles para este plan.</p>
      </div>
    );
  }

  // Filtrar alimentos por categoría seleccionada
  const alimentosPorCategoria = alimentos.filter(
    (a) => a.categoria === categoriaSeleccionada
  );

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">🥗 Alimentos Permitidos</h3>
        <p className="text-gray-600 mb-6">
          Estos son los alimentos que puedes consumir dentro de tu plan calórico. Las porciones
          están indicadas en cada uno.
        </p>
      </div>

      {/* Selector de Categorías */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Selecciona una categoría:
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              onClick={() => setCategoriaSeleccionada(categoria)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                categoriaSeleccionada === categoria
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {categoria}
            </button>
          ))}
        </div>
      </div>

      {/* Lista de Alimentos */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <h4 className="font-bold text-lg">
            {categoriaSeleccionada} ({alimentosPorCategoria.length} alimentos)
          </h4>
        </div>

        <div className="divide-y divide-gray-200">
          {alimentosPorCategoria.map((alimento) => (
            <div
              key={alimento.id}
              className="p-4 hover:bg-blue-50 transition-colors"
            >
              <div className="flex justify-between items-start mb-2">
                <h5 className="font-semibold text-gray-900">{alimento.nombre}</h5>
                {alimento.calorias > 0 && (
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {alimento.calorias} kcal
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600">
                <strong>Porción:</strong> {alimento.racion}
              </p>
            </div>
          ))}
        </div>

        <div className="p-4 bg-gray-50 text-sm text-gray-600">
          <p>
            💡 <strong>Tip:</strong> Puedes combinar estos alimentos de forma libre dentro de
            tu plan calórico. Consulta con un nutriólogo para un plan personalizado.
          </p>
        </div>
      </div>
    </div>
  );
}
