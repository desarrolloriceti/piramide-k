# ⚡ Inicio Rápido - Piramide K

Configurar y ejecutar Piramide K en 5 minutos.

## 1️⃣ Verificar Requisitos (1 minuto)

```bash
node --version    # Debe mostrar v18+
npm --version     # Debe mostrar 8+
```

Si no los tienes, [descarga Node.js aquí](https://nodejs.org/).

## 2️⃣ Configurar Supabase (2 minutos)

### A. Crear Proyecto

1. Ve a [supabase.com](https://supabase.com)
2. Click **"New Project"**
3. Nombre: `piramide-k`
4. Espera a que se cree (5 min aprox)

### B. Copiar Credenciales

1. **Settings** → **API**
2. Copia estos 3 valores:
   - `Project URL`
   - `anon public` 
   - `service_role secret`

## 3️⃣ Configurar Variables de Entorno (1 minuto)

En la carpeta del proyecto:

```bash
cp .env.local.example .env.local
```

Luego edita `.env.local` y pega tus credenciales:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_aqui
```

## 4️⃣ Crear Tablas en Supabase (1 minuto)

En Supabase → **SQL Editor** → **New Query**

Pega esto:

```sql
CREATE TABLE alimentos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL UNIQUE,
  calorias DECIMAL(10, 2) NOT NULL,
  proteinas DECIMAL(10, 2) DEFAULT 0,
  carbohidratos DECIMAL(10, 2) DEFAULT 0,
  grasas DECIMAL(10, 2) DEFAULT 0,
  fibra DECIMAL(10, 2) DEFAULT 0,
  categoria VARCHAR(100),
  unidad VARCHAR(50) DEFAULT 'gramos',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE planes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  calorias_diarias INT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE comidas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  plan_id UUID NOT NULL REFERENCES planes(id),
  alimento_id UUID NOT NULL REFERENCES alimentos(id),
  cantidad DECIMAL(10, 2) NOT NULL,
  tipo VARCHAR(50),
  dia INT
);
```

Click **"Run"**

## 5️⃣ Ejecutar (en la carpeta del proyecto)

```bash
cd C:\PROYECTOS\lapiramidek
npm run dev
```

Abre **http://localhost:3000** 🚀

---

## 📋 Archivos Importantes

| Archivo | Propósito |
|---------|-----------|
| `CLAUDE.md` | 📖 Documentación general |
| `SETUP.md` | ⚙️ Configuración detallada |
| `agents/develop.md` | 💻 Cómo desarrollar |
| `agents/testing.md` | 🧪 Cómo testear |
| `lib/utils.ts` | 🔧 Funciones útiles |
| `lib/supabase.ts` | 🔌 Cliente Supabase |

## 🔥 Próximos Pasos

✅ Pega tu JSON con alimentos en `data/alimentos.json`

✅ Luego podemos:
- Crear script para importar alimentos a Supabase
- Crear página de lista de alimentos
- Crear módulo de planes
- Agregar autenticación

---

**¿Listo?** Avísame cuando tengas tu JSON de alimentos 🥗
