# 🔧 Guía de Scripts - Piramide K

Instrucciones para usar los scripts de la aplicación.

---

## 📋 Scripts Disponibles

### 1️⃣ `npm run verify:env`

Verifica que las variables de entorno estén configuradas correctamente.

**Uso:**
```bash
npm run verify:env
```

**Qué hace:**
- Verifica `NEXT_PUBLIC_SUPABASE_URL`
- Verifica `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Verifica `SUPABASE_SERVICE_ROLE_KEY` (opcional)

**Resultado:**
```
✅ ¡Todas las variables obligatorias están configuradas!
```

**Si falta algo:**
```
❌ Faltan variables de entorno requeridas

Para configurar:
  cp .env.local.example .env.local
  # Edita .env.local con tus credenciales
```

---

### 2️⃣ `npm run import:alimentos`

Importa los 110 alimentos desde `data/alimentos.json` a Supabase.

**Requisitos previos:**
1. `.env.local` configurado con credenciales
2. Tablas creadas en Supabase (ver `create-tables.sql`)

**Uso:**
```bash
npm run import:alimentos
```

**Resultado esperado:**
```
🚀 Iniciando importación de alimentos...

📂 Procesando categoría: CEREALES Y TUBERCULOS
  ✅ Arroz blanco e integral cocido
  ✅ Galleta maría o salada
  ...
  ⏭️ Alimentos existentes detectados...

✅ Importación completada
   ✅ Nuevos alimentos: 110
   ⏭️  Ya existentes: 0
   ❌ Errores: 0

📊 Total de alimentos en Supabase: 110
```

**¿Qué hace?**
1. Lee `data/alimentos.json`
2. Conecta a Supabase con claves públicas
3. Verifica si alimentos ya existen
4. Inserta alimentos nuevos
5. Asigna planes permitidos automáticamente
6. Muestra resumen

**Idempotencia:**
- Se puede ejecutar varias veces
- No duplica alimentos
- Verifica por nombre único

---

## ⚙️ Configuración de Variables de Entorno

### Paso 1: Crear `.env.local`

```bash
cp .env.local.example .env.local
```

### Paso 2: Obtener Credenciales de Supabase

1. Ve a: https://app.supabase.com
2. Selecciona tu proyecto `piramide-k`
3. Ve a **Settings** → **API**
4. Copia:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Paso 3: Editar `.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9... (opcional)
```

### Paso 4: Verificar

```bash
npm run verify:env
```

---

## 🔄 Flujo Completo de Setup

```bash
# 1. Instalar dependencias
npm install

# 2. Crear archivo de variables
cp .env.local.example .env.local

# 3. Editar .env.local con credenciales de Supabase

# 4. Crear tablas en Supabase
#    - Ve a: https://app.supabase.com
#    - SQL Editor → New Query
#    - Pega: scripts/create-tables.sql
#    - Click Run

# 5. Verificar variables
npm run verify:env

# 6. Importar alimentos
npm run import:alimentos

# 7. Ejecutar aplicación
npm run dev

# 8. Acceder a http://localhost:3000
```

---

## 🗄️ Ubicación de Scripts

```
scripts/
├── import-alimentos.js ........... Importador de alimentos
├── create-tables.sql ............ SQL para Supabase
├── verify-env.js ................ Verificador de variables
└── README.md .................... Documentación
```

---

## 🔐 Seguridad

### Claves Públicas vs Privadas

**Públicas (incluir en `.env.local`):**
- ✅ `NEXT_PUBLIC_SUPABASE_URL`
- ✅ `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- ✅ Pueden estar en código público
- ✅ Los scripts las usan para importación

**Privadas (NO incluir en código):**
- ❌ `SUPABASE_SERVICE_ROLE_KEY`
- ❌ NUNCA commitees a Git
- ❌ Solo para desarrollo local
- ❌ Está en `.gitignore` automáticamente

### `.env.local` en `.gitignore`

```bash
# Verificar que .env.local está ignorado
git status

# No debería aparecer .env.local
```

---

## 🆘 Troubleshooting

### "Cannot find module 'dotenv'"

```bash
npm install dotenv
```

### "Variables de entorno no configuradas"

```bash
# Crear desde ejemplo
cp .env.local.example .env.local

# Editar con credenciales de Supabase
nano .env.local  # o tu editor preferido
```

### "Table alimentos does not exist"

```bash
# Crear tablas en Supabase SQL Editor
# Pega: scripts/create-tables.sql
# Click Run

# Luego:
npm run import:alimentos
```

### "Permission denied" al importar

- Verifica que `NEXT_PUBLIC_SUPABASE_ANON_KEY` es correcta
- Verifica que RLS está habilitado en Supabase
- Ver `create-tables.sql` para políticas de seguridad

### Importación lenta

- Normal si hay 110 alimentos
- Se importan uno a uno
- Puede tomar 1-2 minutos
- Muestra progreso en consola

---

## 📊 Monitoreo del Progreso

Mientras se importan alimentos, verás:

```
📂 Procesando categoría: CEREALES Y TUBERCULOS
  ✅ Arroz blanco e integral cocido
  ✅ Galleta maría o salada
  ✅ Telera
  ...
  ⏭️  Papa - Ya existe
  ⏳ Procesando siguiente categoría...
```

---

## ✅ Verificación Post-Importación

Después de importar, verifica en Supabase:

```bash
# 1. Ve a https://app.supabase.com
# 2. Selecciona tu proyecto
# 3. Ve a Table Editor
# 4. Click en "alimentos"
# 5. Deberías ver 110 registros
```

---

## 🎯 Próximos Pasos

Una vez que los alimentos estén importados:

1. ```bash
   npm run dev
   ```

2. Accede a `http://localhost:3000`

3. Prueba la calculadora de IMC

4. Verifica que se cargan los alimentos

5. Prueba guardar un registro

---

## 📝 Notas

- Los scripts usan **claves públicas** (seguro)
- No necesitan credenciales sensibles
- Se pueden ejecutar múltiples veces
- Idempotentes (no duplican datos)
- Cargan variables desde `.env.local` automáticamente

---

## 🚀 Listo!

Cuando todo esté configurado:

```bash
npm run verify:env   # Verifica variables
npm run import:alimentos   # Importa datos
npm run dev   # Ejecuta app
```

---

**Para más información:** Ver `scripts/README.md`
