export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-6 py-12">
        <h2 className="text-5xl font-bold text-gray-900">
          Bienvenido a <span className="text-blue-600">Piramide K</span>
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Tu plataforma de planificación nutricional personalizada. Análisis
          científico de alimentos y planes de nutrición adaptados a tus
          necesidades.
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
            Comenzar Ahora
          </button>
          <button className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition">
            Conocer Más
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
        <div className="p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition">
          <div className="text-4xl mb-4">📊</div>
          <h3 className="text-xl font-bold mb-2">Análisis Detallado</h3>
          <p className="text-gray-600">
            Información nutricional completa de miles de alimentos con datos
            verificados científicamente.
          </p>
        </div>

        <div className="p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition">
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="text-xl font-bold mb-2">Planes Personalizados</h3>
          <p className="text-gray-600">
            Planes de nutrición adaptados a tus objetivos, alergias y
            preferencias dietéticas.
          </p>
        </div>

        <div className="p-8 bg-white rounded-lg shadow-lg hover:shadow-xl transition">
          <div className="text-4xl mb-4">📱</div>
          <h3 className="text-xl font-bold mb-2">Seguimiento en Tiempo Real</h3>
          <p className="text-gray-600">
            Monitorea tu progreso, macronutrientes y metas diarias desde
            cualquier dispositivo.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-5xl font-bold mb-2">+5000</div>
            <p className="text-blue-100">Alimentos en la Base de Datos</p>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">100%</div>
            <p className="text-blue-100">Datos Verificados</p>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">24/7</div>
            <p className="text-blue-100">Disponible Siempre</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-12 space-y-6">
        <h2 className="text-3xl font-bold text-gray-900">
          ¿Listo para Comenzar tu Viaje Nutricional?
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Únete a miles de usuarios que ya están mejorando su salud y bienestar
          con Piramide K.
        </p>
        <button className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition text-lg">
          Crear Mi Perfil Gratuito
        </button>
      </section>
    </div>
  );
}
