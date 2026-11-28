# Scripts - Piramide K

Utilitarios para gestionar la base de datos y datos de la aplicación.

---

## 📄 `import-alimentos.js`

Importa los 110 alimentos desde `data/alimentos.json` a Supabase.

### Requisitos

- Variables de entorno configuradas en `.env.local`:
  ```
  NEXT_PUBLIC_SUPABASE_URL=...
  NEXT_PUBLIC_SUPABASE_ANON_KEY=...
  ```
- Tabla `alimentos` creada en Supabase (ver `create-tables.sql`)

### Uso

```bash
npm run import:alimentos
```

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

### ¿Qué hace?

1. Lee `data/alimentos.json`
2. Conecta a Supabase con credenciales públicas
3. Para cada alimento:
   - Verifica si ya existe
   - Si no existe, lo inserta
   - Asigna planes permitidos según categoría
4. Muestra resumen de importación
5. Verifica total en BD

### Características

- ✅ Usa claves públicas (ANON_KEY)
- ✅ No necesita credenciales sensibles
- ✅ Carga variables desde `.env.local` automáticamente
- ✅ Manejo de errores robusto
- ✅ Mensajes informativos claros
- ✅ Idempotente (se puede ejecutar varias veces)

### Planes Permitidos

Asigna automáticamente según categoría:

| Categoría | Planes |
|-----------|--------|
| Verduras | 1400, 1800, 2000 |
| Frutas | 1400, 1800, 2000 |
| Proteína | 1400, 1800, 2000 |
| Leguminosas | 1800, 2000 |
| Grasas | 1800, 2000 |
| Azúcares | 1800, 2000 |
| Otros | 1800, 2000 |

---

## 📄 `create-tables.sql`

Script SQL para crear las 6 tablas en Supabase.

### Uso

**Opción 1: Desde Supabase UI**

1. Ve a: https://app.supabase.com
2. Selecciona tu proyecto
3. Ve a **SQL Editor** → **New Query**
4. Abre y copia todo el contenido de `create-tables.sql`
5. Pégalo en el editor
6. Click **Run**

**Opción 2: Desde línea de comandos** (si tienes Supabase CLI)

```bash
supabase db push
```

### Tablas Creadas

- ✅ `usuarios` - Perfil del usuario
- ✅ `registros_imc` - Histórico de cálculos de IMC
- ✅ `alimentos` - Base de datos de alimentos
- ✅ `planes_nutricionales` - Planes para usuarios
- ✅ `comidas_plan` - Comidas asignadas a planes
- ✅ `historial_peso` - Seguimiento de peso

### Características

- ✅ Row Level Security (RLS)
- ✅ Índices para performance
- ✅ Foreign Keys con cascadas
- ✅ Timestamps automáticos
- ✅ Validaciones de tipo

---

## 🔧 Variables de Entorno

### `.env.local` (Recomendado)

Usado automáticamente por los scripts:

```bash
cp .env.local.example .env.local
```

Luego edita:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key_aqui (opcional para dev)
```

### `.env.scripts` (Alternativa)

Si prefieres variables separadas:

```bash
cp .env.scripts.example .env.scripts
```

Los scripts cargarán automáticamente este archivo si existe.

---

## ⚠️ Notas Importantes

### Seguridad

- ✅ Los scripts usan **NEXT_PUBLIC_SUPABASE_ANON_KEY**
- ✅ No necesitan `SUPABASE_SERVICE_ROLE_KEY`
- ✅ Es seguro compartir credenciales públicas
- ❌ NUNCA commitees claves privadas a Git

### RLS (Row Level Security)

Los scripts funcionan con RLS habilitado porque:
- La tabla `alimentos` tiene política `SELECT` pública
- Los inserts van a tabla sin restricción de usuario

### Idempotencia

El script `import-alimentos.js` es idempotente:
- Se puede ejecutar múltiples veces
- No duplica alimentos existentes
- Verifica por nombre único

---

## 🆘 Troubleshooting

### Error: "Cannot find module 'dotenv'"

```bash
npm install dotenv
```

### Error: "Variables de entorno no configuradas"

```bash
cp .env.local.example .env.local
# Editar .env.local con credenciales de Supabase
```

### Error: "Table alimentos does not exist"

```
1. Corre create-tables.sql en Supabase
2. Ve a: SQL_SETUP.md para instrucciones
```

### Error: "Permission denied"

- Verifica que `NEXT_PUBLIC_SUPABASE_ANON_KEY` es correcta
- Verifica que RLS está configurado (ver `create-tables.sql`)

### Error: "some alimentos already exist"

Normal, significa que ya fueron importados anteriormente.
El script continúa con los nuevos.

---

## 📋 Proceso Completo

```bash
# 1. Configurar variables de entorno
cp .env.local.example .env.local
# Editar .env.local

# 2. Crear tablas en Supabase
# Ve a Supabase UI → SQL Editor
# Pega create-tables.sql y ejecuta

# 3. Importar alimentos
npm run import:alimentos

# 4. Verificar en Supabase
# Ve a Table Editor → alimentos
# Deberías ver 110 registros
```

---

## 🎯 Próximos Scripts

Pueden agregarse en el futuro:

- `export-alimentos.js` - Exportar a JSON
- `seed-users.js` - Crear usuarios de prueba
- `cleanup.js` - Limpiar BD para desarrollo

---

**¡Listos para usar!** 🚀
