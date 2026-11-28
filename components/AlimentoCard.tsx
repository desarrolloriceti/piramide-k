interface Props {
  nombre: string;
  calorias: number;
  proteinas: number;
  carbohidratos: number;
  grasas: number;
  categoria: string;
}

export default function AlimentoCard({
  nombre,
  calorias,
  proteinas,
  carbohidratos,
  grasas,
  categoria,
}: Props) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-gray-900">{nombre}</h3>
        <p className="text-sm text-gray-500">{categoria}</p>
      </div>

      <div className="space-y-3">
        {/* Calorías - Destaca la principal */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-3">
          <p className="text-sm text-gray-600">Calorías por 100g</p>
          <p className="text-2xl font-bold text-blue-600">{calorias} kcal</p>
        </div>

        {/* Macronutrientes */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-1">Proteínas</p>
            <p className="text-lg font-semibold text-gray-900">{proteinas}g</p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-1">Carbohidratos</p>
            <p className="text-lg font-semibold text-gray-900">
              {carbohidratos}g
            </p>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-1">Grasas</p>
            <p className="text-lg font-semibold text-gray-900">{grasas}g</p>
          </div>
        </div>
      </div>

      {/* Barra de proporción nutricional */}
      <div className="mt-4 space-y-2">
        <p className="text-xs font-semibold text-gray-700">Proporción</p>
        <div className="flex gap-1 h-2 rounded-full overflow-hidden bg-gray-200">
          <div
            className="bg-red-500"
            style={{
              width: `${(proteinas * 4) / calorias * 100}%`,
            }}
            title={`Proteínas: ${proteinas}g`}
          />
          <div
            className="bg-yellow-500"
            style={{
              width: `${(carbohidratos * 4) / calorias * 100}%`,
            }}
            title={`Carbohidratos: ${carbohidratos}g`}
          />
          <div
            className="bg-orange-500"
            style={{
              width: `${(grasas * 9) / calorias * 100}%`,
            }}
            title={`Grasas: ${grasas}g`}
          />
        </div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-red-500 rounded-full" />
            Proteínas
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-yellow-500 rounded-full" />
            Carbohidratos
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 bg-orange-500 rounded-full" />
            Grasas
          </span>
        </div>
      </div>
    </div>
  );
}
