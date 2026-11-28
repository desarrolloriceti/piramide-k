# 🚀 Setup Inicial - Piramide K

Guía paso a paso para configurar el proyecto Piramide K en tu máquina.

## 1️⃣ Requisitos Previos

- **Node.js** 18+ ([Descargar](https://nodejs.org/))
- **npm** (incluido con Node.js)
- **Git** (opcional, pero recomendado)
- **Cuenta Supabase** ([Crear aquí](https://supabase.com))
- **VSCode o editor de código** (recomendado: VSCode)

Verifica que todo esté instalado:

```bash
node --version    # Debe ser v18+
npm --version     # Debe ser 8+
git --version     # (opcional)
```

## 2️⃣ Configuración de Supabase

### Crear Proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) e inicia sesión
2. Click en **"New Project"**
3. Completa los datos:
   - **Name**: `piramide-k`
   - **Database Password**: Usa una contraseña fuerte
   - **Region**: Selecciona la más cercana a ti
4. Click **"Create new project"** y espera (5-10 minutos)

### Obtener Credenciales

1. Una vez creado, ve a **Settings** → **API**
2. Copia estos valores:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role secret` → `SUPABASE_SERVICE_ROLE_KEY`

### Crear Tablas de Base de Datos

1. En Supabase, ve a **SQL Editor**
2. Click en **"New Query"**
3. Copia el siguiente SQL:

```sql
-- Tabla de Alimentos
CREATE TABLE IF NOT EXISTS alimentos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL UNIQUE,
  descripcion TEXT,
  calorias DECIMAL(10, 2) NOT NULL,
  proteinas DECIMAL(10, 2) NOT NULL DEFAULT 0,
  carbohidratos DECIMAL(10, 2) NOT NULL DEFAULT 0,
  grasas DECIMAL(10, 2) NOT NULL DEFAULT 0,
  fibra DECIMAL(10, 2) NOT NULL DEFAULT 0,
  categoria VARCHAR(100),
  unidad VARCHAR(50) DEFAULT 'gramos',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Índices para búsqueda rápida
CREATE INDEX IF NOT EXISTS idx_alimentos_nombre ON alimentos(nombre);
CREATE INDEX IF NOT EXISTS idx_alimentos_categoria ON alimentos(categoria);

-- Tabla de Planes Nutricionales
CREATE TABLE IF NOT EXISTS planes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  descripcion TEXT,
  objetivo VARCHAR(100),
  calorias_diarias INT NOT NULL,
  proteinas_diarias INT NOT NULL,
  carbohidratos_diarios INT NOT NULL,
  grasas_diarias INT NOT NULL,
  dias_semana INT DEFAULT 7,
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_planes_user ON planes(user_id);

-- Tabla de Comidas Programadas
CREATE TABLE IF NOT EXISTS comidas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  plan_id UUID NOT NULL REFERENCES planes(id) ON DELETE CASCADE,
  alimento_id UUID NOT NULL REFERENCES alimentos(id) ON DELETE CASCADE,
  cantidad DECIMAL(10, 2) NOT NULL,
  tipo VARCHAR(50) NOT NULL,
  dia INT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_comidas_plan ON comidas(plan_id);
CREATE INDEX IF NOT EXISTS idx_comidas_alimento ON comidas(alimento_id);
```

4. Click **"Run"** para ejecutar
5. Verifica que las tablas se crearon exitosamente

## 3️⃣ Configuración del Proyecto Local

### Paso 1: Navega al proyecto

```bash
cd C:\PROYECTOS\lapiramidek
```

### Paso 2: Configurar Variables de Entorno

```bash
# Copia el archivo de ejemplo
cp .env.local.example .env.local
```

Luego edita `.env.local` y pega tus credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

### Paso 3: Instalar dependencias

```bash
npm install
```

**Nota**: Ya incluye:
- ✅ Next.js 15
- ✅ React 19
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ Supabase Client

## 4️⃣ Cargar datos de Alimentos

### Opción A: Desde el archivo JSON

Si tienes un `alimentos.json`, copialo a `data/alimentos.json`

Luego ejecuta un script para importar (te lo pasaré después).

### Opción B: Agregar manualmente en Supabase

1. En Supabase, ve a **Table Editor**
2. Selecciona tabla `alimentos`
3. Click **"Insert row"** y agrega datos

## 5️⃣ Ejecutar el Proyecto

### Desarrollo

```bash
npm run dev
```

Accede a: **http://localhost:3000**

Verás:
- ✅ Header con logo "🥗 Piramide K"
- ✅ Página principal con características
- ✅ Footer con enlaces
- ✅ Todo con estilos Tailwind CSS

### Compilar para Producción

```bash
npm run build
npm start
```

## 6️⃣ Verificar que Todo Funciona

Abre tu navegador y verifica:

- [ ] **Página carga correctamente** → http://localhost:3000
- [ ] **Tailwind CSS funciona** → Colores azules en header/footer
- [ ] **Layout responsive** → Redimensiona la ventana
- [ ] **Console sin errores** → F12 → Console

## 7️⃣ Próximos Pasos

Una vez que todo esté configurado:

1. **Cargar datos JSON** de alimentos
2. **Crear rutas de API** para:
   - Obtener alimentos
   - Crear planes
   - Guardar comidas
3. **Desarrollar Frontend** para:
   - Página de alimentos
   - Creador de planes
   - Dashboard de seguimiento

## 🆘 Troubleshooting

### Error: "Cannot find module 'supabase'"

```bash
npm install @supabase/supabase-js
```

### Error: "NEXT_PUBLIC_SUPABASE_URL is not set"

Verifica que `.env.local` está en la raíz y tiene las variables correctas.

Reinicia el servidor:
```bash
# Detén npm run dev (Ctrl+C)
npm run dev
```

### Puerto 3000 ya está en uso

```bash
# Usa otro puerto
npm run dev -- -p 3001
```

### Base de datos conexión rechazada

- Verifica que las credenciales sean correctas
- Confirma que tu IP está permitida en Supabase (Settings → Database)
- Reinicia el servidor

## 📚 Documentación

- **[CLAUDE.md](./CLAUDE.md)** - Visión general del proyecto
- **[README.md](./README.md)** - Guía completa
- **[agents/develop.md](./agents/develop.md)** - Convenciones de código
- **[agents/testing.md](./agents/testing.md)** - Testing y QA

## ✅ Checklist Final

- [ ] Node.js 18+ instalado
- [ ] Proyecto Next.js creado
- [ ] Supabase configurado
- [ ] `.env.local` completado
- [ ] `npm install` ejecutado
- [ ] `npm run dev` funciona
- [ ] Página se carga en localhost:3000
- [ ] No hay errores en consola

## 🎉 ¡Listo!

Ya puedes comenzar a desarrollar Piramide K. Consulta `agents/develop.md` para las convenciones de código.

---

**¿Preguntas?** Revisa los docs o crea un issue en el repositorio.
