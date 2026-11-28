# 🎯 LOS 4 PASOS - Resumen Rápido

## PASO 1: Importar Alimentos a Supabase ✅

```bash
npm run import:alimentos
```

Resultado esperado:
```
✅ Importación completada
   ✅ Nuevos alimentos: 110
   ⏭️  Ya existentes: 0
   ❌ Errores: 0

📊 Total de alimentos en Supabase: 110
```

---

## PASO 2: Crear Repo en GitHub

### 2a. Crear repo vacío
- Ve a https://github.com/new
- Name: `piramide-k`
- Create repository

### 2b. Subir código

```bash
cd C:\PROYECTOS\lapiramidek
git add .
git commit -m "🚀 Initial commit: Piramide K"
git remote add origin https://github.com/YOUR_USER/piramide-k.git
git branch -M main
git push -u origin main
```

**Verifica**: https://github.com/YOUR_USER/piramide-k

---

## PASO 3: Configurar Supabase

### 3a. Crear Tablas

En Supabase → SQL Editor → New Query → Pega esto:

```sql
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

CREATE INDEX idx_alimentos_nombre ON alimentos(nombre);
CREATE INDEX idx_alimentos_categoria ON alimentos(categoria);
```

### 3b. Obtener Credenciales

En Supabase → Settings → API

Copia estos valores para Vercel:
```
NEXT_PUBLIC_SUPABASE_URL = ...
NEXT_PUBLIC_SUPABASE_ANON_KEY = ...
```

---

## PASO 4: Deployar en Vercel

### 4a. Importar Proyecto

1. Ve a https://vercel.com/new
2. GitHub → Selecciona `piramide-k`
3. Click "Import"

### 4b. Configurar Variables

En Vercel → tu proyecto → Settings → Environment Variables

Agrega:
```
NEXT_PUBLIC_SUPABASE_URL = (tu URL de Supabase)
NEXT_PUBLIC_SUPABASE_ANON_KEY = (tu anon key)
```

### 4c. Deployar

Click "Deploy" y espera ~5 minutos ⏳

### 4d. Verificar

Tu app está en producción: `https://piramide-k.vercel.app`

---

## ✅ Checklist de Verificación

- [ ] Paso 1: `npm run import:alimentos` ejecutado (110 alimentos)
- [ ] Paso 2: Repo en GitHub creado y pusheado
- [ ] Paso 3: Variables en Supabase copiadas
- [ ] Paso 4: Vercel muestra "✓ Production Ready"
- [ ] URL funciona: `https://piramide-k.vercel.app`
- [ ] API funciona: `https://piramide-k.vercel.app/api/alimentos`

---

## 🎉 ¡LISTO!

Tu app está en producción y todos los datos están sincronizados 🚀

**Próximos pasos opcionales:**
- Crear página de lista de alimentos
- Implementar búsqueda
- Crear módulo de planes nutricionales
- Agregar autenticación de usuarios
