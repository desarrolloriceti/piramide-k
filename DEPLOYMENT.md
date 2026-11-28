# 🚀 Guía de Deployment - Piramide K

Instrucciones completas para los 4 pasos: Importar datos, GitHub, Supabase y Vercel.

---

## ✅ PASO 1: Importar Alimentos a Supabase

Ya está todo listo. Los alimentos están en `data/alimentos.json`.

### 1.1 Verificar variables de entorno

Asegúrate que `.env.local` tiene:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
```

### 1.2 Ejecutar el script de importación

```bash
npm run import:alimentos
```

Verás algo como:
```
🚀 Iniciando importación de alimentos...

📂 Procesando categoría: CEREALES Y TUBERCULOS
  ✅ Arroz blanco e integral cocido
  ✅ Galleta maría o salada
  ...

✅ Importación completada
   ✅ Nuevos alimentos: 110
   ⏭️  Ya existentes: 0
   ❌ Errores: 0

📊 Total de alimentos en Supabase: 110
```

✅ **Listo!** Los alimentos están en Supabase.

---

## 📌 PASO 2: Crear Repo en GitHub y Subir Todo

### 2.1 Crear repositorio en GitHub

1. Ve a [github.com/new](https://github.com/new)
2. **Repository name**: `piramide-k`
3. **Description**: Piramide K - Nutrición Inteligente
4. **Public** o **Private** (tú eliges)
5. ✅ Click **"Create repository"**

### 2.2 Inicializar Git y subir

En tu carpeta del proyecto:

```bash
cd C:\PROYECTOS\lapiramidek

# Si aún no hay .git
git init

# Agregar archivos
git add .

# Primer commit
git commit -m "🚀 Initial commit: Piramide K structure"

# Agregar remote (reemplaza USER por tu usuario)
git remote add origin https://github.com/USER/piramide-k.git

# Cambiar rama principal a 'main'
git branch -M main

# Subir a GitHub
git push -u origin main
```

### 2.3 Verificar en GitHub

Accede a `https://github.com/USER/piramide-k` y verifica que todo está ahí ✓

**Archivos importantes que debe tener:**
- ✅ `CLAUDE.md`, `README.md`, `SETUP.md`
- ✅ `app/`, `components/`, `lib/`, `data/`
- ✅ `package.json`, `tsconfig.json`
- ✅ `data/alimentos.json` ✅
- ✅ `scripts/import-alimentos.js`

---

## ⚙️ PASO 3: Configurar Supabase

### 3.1 Crear tablas en Supabase (si no existen)

Ve a **Supabase** → **SQL Editor** → **New Query**

Pega esto:

```sql
-- Tabla alimentos
CREATE TABLE IF NOT EXISTS alimentos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL UNIQUE,
  racion VARCHAR(255),
  categoria VARCHAR(100),
  descripcion TEXT,
  calorias DECIMAL(10, 2) DEFAULT 0,
  proteinas DECIMAL(10, 2) DEFAULT 0,
  carbohidratos DECIMAL(10, 2) DEFAULT 0,
  grasas DECIMAL(10, 2) DEFAULT 0,
  fibra DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_alimentos_nombre ON alimentos(nombre);
CREATE INDEX IF NOT EXISTS idx_alimentos_categoria ON alimentos(categoria);

-- Tabla planes
CREATE TABLE IF NOT EXISTS planes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID,
  nombre VARCHAR(255) NOT NULL,
  calorias_diarias INT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla comidas
CREATE TABLE IF NOT EXISTS comidas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  plan_id UUID REFERENCES planes(id),
  alimento_id UUID REFERENCES alimentos(id),
  cantidad DECIMAL(10, 2),
  tipo VARCHAR(50),
  dia INT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

Click **"Run"**

### 3.2 Configurar seguridad

**Row Level Security (RLS)** - Es recomendado pero opcional para MVP:

```sql
-- Habilitar RLS
ALTER TABLE alimentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE planes ENABLE ROW LEVEL SECURITY;
ALTER TABLE comidas ENABLE ROW LEVEL SECURITY;

-- Permitir lecturas públicas de alimentos
CREATE POLICY "Allow read alimentos" ON alimentos
  FOR SELECT USING (true);

-- Permitir lectura y escritura de planes al usuario propietario
CREATE POLICY "Allow read own plans" ON planes
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Allow insert own plans" ON planes
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

### 3.3 Obtener credenciales para Vercel

En Supabase → **Settings** → **API**

Copiar:
- `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
- `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `service_role secret` → `SUPABASE_SERVICE_ROLE_KEY`

---

## 🌐 PASO 4: Deployar en Vercel

### 4.1 Preparar el proyecto

```bash
# Asegurar que todo esté commiteado
git add .
git commit -m "✅ Ready for deployment"
git push origin main
```

### 4.2 Crear cuenta Vercel (si no tienes)

Ve a [vercel.com](https://vercel.com) y:
1. Click **"Sign Up"**
2. Conecta con GitHub
3. Autoriza Vercel

### 4.3 Importar proyecto

1. Ve a [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Busca `piramide-k`
4. Click **"Import"**

### 4.4 Configurar variables de entorno

En Vercel:
1. Click en tu proyecto
2. **Settings** → **Environment Variables**
3. Agrega estas 2 variables:

```
NEXT_PUBLIC_SUPABASE_URL = https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = tu_anon_key_aqui
```

**Nota**: NO necesitas `SUPABASE_SERVICE_ROLE_KEY` en Vercel (solo para server-side imports).

### 4.5 Deployar

1. Click **"Deploy"**
2. Espera ~5 minutos
3. ✅ ¡Listo!

Te dará una URL como: `https://piramide-k.vercel.app`

### 4.6 Verificar deployment

1. Abre tu URL
2. Verifica que carga correctamente
3. Abre console (F12) para ver que no hay errores

---

## 🧪 Testing Post-Deployment

Accede a `https://piramide-k.vercel.app` y verifica:

- ✅ Página carga
- ✅ Header muestra "🥗 Piramide K"
- ✅ Tailwind CSS funciona (colores azules)
- ✅ Responsive en móvil
- ✅ No hay errores en console
- ✅ API route funciona: `https://piramide-k.vercel.app/api/alimentos`

---

## 📋 Resumen de Variables por Ambiente

### Desarrollo (`.env.local`)
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=anon_key
SUPABASE_SERVICE_ROLE_KEY=service_role_key
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Producción (Vercel)
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=anon_key
# NO incluir SUPABASE_SERVICE_ROLE_KEY en Vercel
```

---

## 🔄 Deployment Futuro

Después que esté en Vercel, cada push a `main` se deployará automáticamente:

```bash
git add .
git commit -m "✨ Nueva feature"
git push origin main
# Vercel deployará automáticamente en ~2-3 minutos
```

---

## ❌ Troubleshooting

### "Cannot find module '@supabase/supabase-js'"
```bash
npm install
```

### "NEXT_PUBLIC_SUPABASE_URL is not set"
Verifica que las variables en Vercel están configuradas.

### API retorna 500
Revisa que `SUPABASE_SERVICE_ROLE_KEY` está en `.env.local` localmente.

### Vercel dice "Build failed"
```bash
npm run build
# Ejecuta localmente para ver errores
```

---

## ✅ Checklist Final

- [ ] `.env.local` configurado localmente
- [ ] `npm run import:alimentos` ejecutado
- [ ] Alimentos en Supabase (110+)
- [ ] Repo en GitHub creado y pusheado
- [ ] Variables en Supabase configuradas
- [ ] Variables en Vercel configuradas
- [ ] Deployment en Vercel exitoso
- [ ] URL pública accesible
- [ ] No hay errores en console

---

## 🎉 ¡Todo Listo!

Tu app está en producción: `https://piramide-k.vercel.app`

**Próximos pasos:**
- Crear página de alimentos
- Implementar búsqueda
- Crear módulo de planes
- Agregar autenticación
