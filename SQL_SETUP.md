# 📊 SQL Setup - Piramide K

Instrucciones completas para configurar las tablas en Supabase.

## 🚀 Paso 1: Acceder a Supabase

1. Ve a: https://app.supabase.com
2. Selecciona tu proyecto `piramide-k`
3. Ve a **SQL Editor**
4. Click en **New Query**

## 📝 Paso 2: Copiar el SQL

Abre el archivo: `scripts/create-tables.sql`

Contiene:
- ✅ Tabla `usuarios` - Almacena datos del usuario
- ✅ Tabla `registros_imc` - Histórico de cálculos de IMC
- ✅ Tabla `alimentos` - Base de datos de alimentos mejorada
- ✅ Tabla `planes_nutricionales` - Planes creados para usuarios
- ✅ Tabla `comidas_plan` - Comidas asignadas a planes
- ✅ Tabla `historial_peso` - Seguimiento del peso

## ⚙️ Paso 3: Ejecutar el SQL

1. Pega el contenido de `scripts/create-tables.sql` en el editor
2. Click **Run** (esquina inferior derecha)
3. Espera a que aparezca ✅ **Query executed successfully**

## 📋 Tablas Creadas

### 1. `usuarios`
```
Campos:
- id (UUID) - PK
- email (VARCHAR) - UNIQUE
- nombre (VARCHAR)
- edad (INT)
- genero (VARCHAR) - 'hombre' o 'mujer'
- peso_actual (DECIMAL)
- altura (DECIMAL) - en metros
- objetivo (VARCHAR)
- actividad (VARCHAR)
- created_at, updated_at (TIMESTAMP)
```

### 2. `registros_imc`
```
Campos:
- id (UUID) - PK
- usuario_id (UUID) - FK a usuarios
- peso (DECIMAL)
- altura (DECIMAL)
- imc (DECIMAL)
- categoria (VARCHAR)
- plan_recomendado (VARCHAR)
- calorias_recomendadas (INT)
- created_at (TIMESTAMP)
```

### 3. `alimentos`
```
Campos:
- id (UUID) - PK
- nombre (VARCHAR) - UNIQUE
- racion (VARCHAR)
- categoria (VARCHAR)
- descripcion (TEXT)
- calorias (DECIMAL)
- proteinas (DECIMAL)
- carbohidratos (DECIMAL)
- grasas (DECIMAL)
- fibra (DECIMAL)
- planes_permitidos (TEXT[]) - Array de planes
- created_at, updated_at (TIMESTAMP)
```

### 4. `planes_nutricionales`
```
Campos:
- id (UUID) - PK
- usuario_id (UUID) - FK a usuarios
- nombre (VARCHAR)
- calorias_diarias (INT)
- proteinas_diarias (INT)
- carbohidratos_diarios (INT)
- grasas_diarias (INT)
- objetivo (VARCHAR)
- dias_semana (INT)
- activo (BOOLEAN)
- created_at, updated_at (TIMESTAMP)
```

### 5. `comidas_plan`
```
Campos:
- id (UUID) - PK
- plan_id (UUID) - FK a planes_nutricionales
- alimento_id (UUID) - FK a alimentos
- cantidad (DECIMAL)
- tipo (VARCHAR) - 'desayuno', 'almuerzo', 'cena', 'snack'
- dia_semana (INT) - 1-7
- created_at (TIMESTAMP)
```

### 6. `historial_peso`
```
Campos:
- id (UUID) - PK
- usuario_id (UUID) - FK a usuarios
- peso (DECIMAL)
- fecha (DATE)
- notas (TEXT)
- created_at (TIMESTAMP)
```

## 🔐 Seguridad (RLS)

El SQL incluye **Row Level Security** configurado:

- ✅ Usuarios solo ven sus propios datos
- ✅ Alimentos son públicos (readable)
- ✅ Planes y comidas protegidos por usuario
- ✅ Historial de peso privado

## 🔗 Índices Creados

Mejoran la performance de búsquedas:
- `idx_usuarios_email` - Búsqueda rápida por email
- `idx_registros_imc_usuario` - IMC de un usuario
- `idx_registros_imc_fecha` - IMC ordenados por fecha
- `idx_alimentos_nombre` - Búsqueda de alimentos
- `idx_alimentos_categoria` - Alimentos por categoría
- `idx_planes_usuario` - Planes del usuario
- `idx_comidas_plan` - Comidas de un plan
- `idx_historial_peso_usuario` - Peso del usuario
- `idx_historial_peso_fecha` - Fechas de peso

## ✅ Verificación

Después de ejecutar el SQL, verifica en Supabase:

1. Ve a **Table Editor**
2. Deberías ver 6 tablas:
   - ✅ usuarios
   - ✅ registros_imc
   - ✅ alimentos
   - ✅ planes_nutricionales
   - ✅ comidas_plan
   - ✅ historial_peso

3. Click en cada tabla para verificar campos

## 🚨 Si Algo Sale Mal

### Error: "table already exists"

```sql
-- Eliminar tablas existentes
DROP TABLE IF EXISTS comidas_plan CASCADE;
DROP TABLE IF EXISTS historial_peso CASCADE;
DROP TABLE IF EXISTS planes_nutricionales CASCADE;
DROP TABLE IF EXISTS registros_imc CASCADE;
DROP TABLE IF EXISTS alimentos CASCADE;
DROP TABLE IF EXISTS usuarios CASCADE;
```

Luego ejecuta el SQL completo de nuevo.

### Error: "permission denied"

Asegúrate que:
- ✅ Estás autenticado en Supabase
- ✅ El proyecto es tuyo
- ✅ Usas el rol correcto (service_role)

## 📝 Notas

- **Altura se almacena en metros** (ej: 1.75)
- **Peso se almacena en kg** (ej: 70)
- **IMC es un número con 2 decimales** (ej: 22.86)
- **Planes permitidos en alimentos** es un array: `['plan_1400', 'plan_1800', 'plan_2000']`

## 🎯 Próximo Paso

Una vez creadas las tablas, corre el script de importación:

```bash
npm run import:alimentos
```

Esto importará los 110 alimentos a la tabla `alimentos`.

---

**Listo!** Las tablas están configuradas y listas para la aplicación. 🚀
