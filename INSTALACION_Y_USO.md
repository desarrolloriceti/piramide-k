# 🚀 Instalación y Uso de Piramide K

Guía completa para instalar, configurar y usar la aplicación.

---

## 📋 REQUISITOS

- **Node.js** 18+
- **npm** 8+
- **Cuenta Supabase** (gratuita)
- **Git** (opcional, para versionado)

---

## 🔧 INSTALACIÓN LOCAL

### Paso 1: Descargar/Clonar el Proyecto

```bash
cd C:\PROYECTOS
git clone https://github.com/YOUR_USER/piramide-k.git
cd piramide-k
```

O si ya tienes la carpeta:

```bash
cd C:\PROYECTOS\lapiramidek
```

### Paso 2: Instalar Dependencias

```bash
npm install
```

Esto instalará:
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Supabase Client
- Y todas las dependencias

### Paso 3: Configurar Variables de Entorno

Copia el archivo de ejemplo:

```bash
cp .env.local.example .env.local
```

Edita `.env.local` y pega tus credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key_aqui
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**Dónde obtener las credenciales:**
1. Ve a: https://app.supabase.com
2. Selecciona tu proyecto
3. Ve a **Settings** → **API**
4. Copia los valores

### Paso 4: Crear Tablas en Supabase

1. Ve a Supabase → **SQL Editor**
2. Click **New Query**
3. Abre `scripts/create-tables.sql`
4. Copia todo el contenido
5. Pégalo en el editor
6. Click **Run**
7. Espera ✅ Query executed successfully

Alternativa rápida:
- Ve a `SQL_SETUP.md` para más detalles

### Paso 5: Importar Alimentos

```bash
npm run import:alimentos
```

Esto cargará los 110 alimentos a Supabase.

Resultado esperado:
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

### Paso 6: Ejecutar en Desarrollo

```bash
npm run dev
```

Accede a: **http://localhost:3000**

Deberías ver:
- ✅ Header "🥗 Piramide K"
- ✅ Calculadora de IMC
- ✅ Página con hero section
- ✅ Footer

---

## 📊 USAR LA APLICACIÓN

### Flujo Principal

1. **Accede a http://localhost:3000**

2. **Completa el formulario de IMC:**
   - Peso (kg): ej 70
   - Altura (m): ej 1.75
   - Edad: ej 30
   - Género: Hombre/Mujer
   - Actividad: Sedentario a Intenso

3. **Click "📊 Calcular IMC"**

4. **Ve el resultado:**
   - IMC calculado (ej 22.86)
   - Categoría (Normal, Sobrepeso, etc)
   - Plan recomendado (1400, 1800, 2000 kcal)
   - Calorías diarias
   - Distribución de macros

5. **Opciones:**
   - **Ver alimentos permitidos**: Muestra lista de alimentos por categoría
   - **Guardar registro**: Guarda tu perfil en Supabase

---

## 🧪 TESTING

### Ejecutar Tests

```bash
npm test
```

Esto ejecuta:
- Tests de utilidades (cálculos)
- Tests de componentes
- Cobertura de código

Verificará:
- ✅ Cálculo correcto de IMC
- ✅ Categorización de peso
- ✅ Cálculo de calorías
- ✅ Distribución de macros
- ✅ Renderizado de UI
- ✅ Validación de formulario

---

## 📦 COMPILAR PARA PRODUCCIÓN

### Build

```bash
npm run build
```

Genera carpeta `.next` con código optimizado.

### Start

```bash
npm start
```

Ejecuta la versión de producción en puerto 3000.

---

## 🚀 DEPLOY EN VERCEL

### Paso 1: Subir a GitHub (si aún no lo hiciste)

```bash
git remote add origin https://github.com/YOUR_USER/piramide-k.git
git push -u origin main
```

### Paso 2: Ir a Vercel

Ve a: https://vercel.com/new

### Paso 3: Importar Proyecto

1. Click **GitHub**
2. Autoriza Vercel
3. Selecciona `piramide-k`
4. Click **Import**

### Paso 4: Configurar Variables

En Vercel → tu proyecto → Settings → Environment Variables

Agrega:
```
NEXT_PUBLIC_SUPABASE_URL = https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = tu_anon_key
```

### Paso 5: Deploy

Click **Deploy**

Espera ~5 minutos y tu app estará en producción:
```
https://piramide-k.vercel.app
```

---

## 📁 ESTRUCTURA DE CARPETAS

```
piramide-k/
├── app/
│   ├── page.tsx ..................... Página principal
│   ├── layout.tsx ................... Layout global
│   ├── globals.css .................. Estilos Tailwind
│   └── api/alimentos/route.ts ....... API de alimentos
│
├── components/
│   ├── CalculadoraIMC.tsx ........... Formulario IMC
│   ├── ResultadoIMC.tsx ............. Resultado y recomendaciones
│   ├── ListaAlimentos.tsx ........... Lista de alimentos
│   └── GuardarRegistro.tsx .......... Guardado en Supabase
│
├── lib/
│   ├── supabase.ts .................. Cliente Supabase
│   └── utils.ts ..................... Funciones de cálculo
│
├── scripts/
│   ├── create-tables.sql ............ SQL para Supabase
│   └── import-alimentos.js .......... Importador de alimentos
│
├── data/
│   └── alimentos.json ............... Base de datos JSON (110 items)
│
├── __tests__/
│   ├── lib/utils.test.ts ............ Tests de funciones
│   └── components/CalculadoraIMC.test.tsx ... Tests de componentes
│
└── docs/
    ├── README.md .................... (este archivo)
    ├── CLAUDE.md .................... Visión general
    ├── SQL_SETUP.md ................. Setup de Supabase
    ├── FUNCIONALIDAD_COMPLETA.md .... Verificación
    └── ...
```

---

## 🔐 SEGURIDAD

### Variables de Entorno

✅ **NUNCA** commitees `.env.local`
✅ Está en `.gitignore` automáticamente
✅ Usa `.env.local.example` como plantilla

### En Producción (Vercel)

✅ Solo usa `NEXT_PUBLIC_*` variables públicas
✅ **NO** incluyas `SUPABASE_SERVICE_ROLE_KEY`
✅ Usa solo la `anon key`

---

## 📝 COMANDOS ÚTILES

```bash
# Desarrollo
npm run dev              # Iniciar servidor local

# Producción
npm run build            # Compilar
npm start                # Ejecutar compilado

# Testing
npm test                 # Ejecutar tests
npm test -- --coverage   # Con cobertura

# Linting
npm run lint             # Validar código

# Datos
npm run import:alimentos # Importar 110 alimentos

# Git
git status               # Ver cambios
git add .                # Agregar cambios
git commit -m "..."      # Commit
git push origin main     # Subir a GitHub
```

---

## 🆘 TROUBLESHOOTING

### Error: "Cannot find module '@supabase/supabase-js'"

```bash
npm install @supabase/supabase-js
```

### Error: "NEXT_PUBLIC_SUPABASE_URL is not set"

Verifica:
1. `.env.local` existe en la raíz
2. Tiene las variables correctas
3. Reinicia: `npm run dev`

### Error: "Port 3000 is already in use"

```bash
# Usa otro puerto
npm run dev -- -p 3001
```

### Error: "Alimentos no cargan"

1. Verifica que las tablas estén creadas en Supabase
2. Corre: `npm run import:alimentos`
3. Revisa console (F12) para errores

### Error: "Cannot guardar registro"

1. Verifica que Supabase está conectado
2. Revisa variables de entorno
3. Mira console para detalles del error

---

## 📚 DOCUMENTACIÓN COMPLETA

Otros archivos importantes:

| Archivo | Propósito |
|---------|-----------|
| `CLAUDE.md` | Visión general del proyecto |
| `README.md` | Guía técnica |
| `4PASOS.md` | Los 4 pasos principales |
| `DEPLOYMENT.md` | Deployment en Supabase y Vercel |
| `SETUP.md` | Configuración inicial |
| `QUICKSTART.md` | Setup en 5 minutos |
| `SQL_SETUP.md` | Setup de SQL |
| `FUNCIONALIDAD_COMPLETA.md` | Verificación de módulos |
| `agents/develop.md` | Convenciones de desarrollo |
| `agents/testing.md` | Estrategia de testing |

---

## ✅ CHECKLIST DE VERIFICACIÓN

Después de instalar, verifica:

- [ ] `npm install` completó sin errores
- [ ] `.env.local` tiene credenciales de Supabase
- [ ] SQL ejecutado en Supabase ✅
- [ ] `npm run import:alimentos` cargó 110 items
- [ ] `npm run dev` ejecuta sin errores
- [ ] Accedes a http://localhost:3000
- [ ] Formulario carga y es funcional
- [ ] Puedes calcular IMC
- [ ] Se muestran alimentos
- [ ] Puedes guardar registro
- [ ] `npm test` pasa todos los tests

---

## 🎉 ¡LISTO!

Tu instancia de Piramide K está funcionando. Ahora puedes:

1. ✅ Calcular IMC personalizados
2. ✅ Ver alimentos permitidos
3. ✅ Guardar perfiles
4. ✅ Seguir histórico de peso
5. ✅ Recibir planes nutricionales

---

## 📞 SOPORTE

Si hay problemas:

1. Revisa `TROUBLESHOOTING` arriba
2. Verifica los logs de consola (F12)
3. Revisa `SQL_SETUP.md` si es de BD
4. Revisa documentación en `agents/`

---

**¡Disfruta usando Piramide K!** 🥗
