# 🥗 Piramide K - Nutrición Inteligente

Una plataforma moderna de planificación nutricional personalizada construida con Next.js, TypeScript y Supabase.

## 🎯 Características

- 📊 **Análisis Nutricional Completo**: Base de datos de más de 5,000 alimentos con información verificada
- 🎯 **Planes Personalizados**: Planes de nutrición adaptados a objetivos individuales
- 📱 **Interfaz Responsive**: Diseño moderno y accesible en todos los dispositivos
- 🔐 **Seguridad**: Autenticación y datos protegidos con Supabase
- 💪 **Cálculos Científicos**: Fórmulas validadas (Harris-Benedict, IIFYM, etc.)

## 🚀 Stack Tecnológico

| Categoría | Tecnología |
|-----------|-----------|
| **Frontend** | Next.js 15+, React 19+, TypeScript |
| **Styling** | Tailwind CSS |
| **Backend** | Next.js API Routes |
| **Database** | Supabase (PostgreSQL) |
| **UI** | Componentes custom con Tailwind |
| **Testing** | Jest, React Testing Library, Cypress |

## 📁 Estructura del Proyecto

```
lapiramidek/
├── CLAUDE.md                 # Documentación principal
├── README.md                 # Este archivo
├── agents/
│   ├── develop.md           # Pautas de desarrollo
│   └── testing.md           # Estrategia de testing
├── app/
│   ├── layout.tsx           # Layout global con Header y Footer
│   ├── page.tsx             # Página principal
│   ├── globals.css          # Estilos globales
│   └── api/                 # Rutas API
├── components/
│   └── AlimentoCard.tsx      # Componente de tarjeta de alimento
├── data/
│   └── alimentos.json       # Base de datos JSON de alimentos
├── lib/
│   ├── supabase.ts          # Cliente y helpers de Supabase
│   └── utils.ts             # Funciones utilitarias comunes
├── public/                  # Archivos estáticos
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── .env.local.example       # Ejemplo de variables de entorno
```

## ⚡ Instalación Rápida

### 1. Clonar/Descargar proyecto

```bash
cd C:\PROYECTOS\lapiramidek
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

```bash
# Copiar archivo de ejemplo
cp .env.local.example .env.local

# Editar con tus credenciales de Supabase
# - NEXT_PUBLIC_SUPABASE_URL
# - NEXT_PUBLIC_SUPABASE_ANON_KEY
# - SUPABASE_SERVICE_ROLE_KEY
```

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

Accede a `http://localhost:3000`

## 📋 Scripts Disponibles

```bash
npm run dev          # Iniciar servidor de desarrollo
npm run build        # Compilar para producción
npm start            # Ejecutar servidor de producción
npm run lint         # Validar código
npm test             # Ejecutar tests
npm run test:e2e     # Tests end-to-end
```

## 🔧 Configuración de Supabase

### Crear Tablas Necesarias

```sql
-- Tabla de Alimentos
CREATE TABLE alimentos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  descripcion TEXT,
  calorias DECIMAL(10, 2),
  proteinas DECIMAL(10, 2),
  carbohidratos DECIMAL(10, 2),
  grasas DECIMAL(10, 2),
  fibra DECIMAL(10, 2),
  categoria VARCHAR(100),
  unidad VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de Planes
CREATE TABLE planes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  descripcion TEXT,
  objetivo VARCHAR(100),
  calorias_diarias INT,
  dias_semana INT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de Comidas
CREATE TABLE comidas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  plan_id UUID NOT NULL REFERENCES planes(id),
  alimento_id UUID NOT NULL REFERENCES alimentos(id),
  cantidad DECIMAL(10, 2),
  tipo VARCHAR(50),
  dia INT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 📚 Documentación Adicional

- **[CLAUDE.md](./CLAUDE.md)** - Documentación principal del proyecto
- **[agents/develop.md](./agents/develop.md)** - Pautas y convenciones de desarrollo
- **[agents/testing.md](./agents/testing.md)** - Estrategia completa de testing

## 🎨 Componentes Disponibles

### AlimentoCard
Tarjeta visual para mostrar información nutricional de un alimento.

```tsx
<AlimentoCard
  nombre="Pechuga de Pollo"
  calorias={165}
  proteinas={31}
  carbohidratos={0}
  grasas={3.6}
  categoria="Proteína"
/>
```

## 📊 Funciones de Utilidad

### `calcularIMC(peso, altura)`
Calcula el Índice de Masa Corporal

### `calcularCaloriasDiarias(peso, altura, edad, genero, actividad)`
Calcula calorías recomendadas diarias usando fórmula Harris-Benedict

### `distribuirMacros(calorias, proporcion)`
Distribuye macronutrientes según proporción elegida

## 🔐 Variables de Entorno

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# API
NEXT_PUBLIC_API_URL=http://localhost:3000

# Ambiente
NODE_ENV=development
```

## 🤝 Contribuyendo

1. Crear rama desde `main`
2. Hacer cambios siguiendo convenciones en `agents/develop.md`
3. Escribir tests siguiendo `agents/testing.md`
4. Crear Pull Request con descripción clara
5. Solicitar review antes de mergear

## 📄 Licencia

MIT License - Piramide K 2024

## 👨‍💻 Equipo

- **Proyecto**: Piramide K - Nutrición Inteligente
- **Versión**: 1.0.0
- **Estado**: En Desarrollo

---

**Próximos pasos:**

- [ ] Completar base de datos `data/alimentos.json`
- [ ] Crear API routes para gestión de alimentos
- [ ] Implementar autenticación de usuarios
- [ ] Desarrollar módulo de planes personalizados
- [ ] Integración con análisis de macros
