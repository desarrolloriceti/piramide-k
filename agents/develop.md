# Guía de Desarrollo - Piramide K

## Convenciones de Código

### TypeScript

- Usar tipos explícitos en funciones
- Preferir interfaces sobre tipos
- Validar entrada de datos

```typescript
interface Alimento {
  id: string;
  nombre: string;
  calorias: number;
  proteinas: number;
  carbohidratos: number;
  grasas: number;
}
```

### React Components

- Usar componentes funcionales
- Priorizar `app/` router sobre `pages/`
- Componentes reutilizables en `/components`

```typescript
interface Props {
  titulo: string;
  contenido: string;
}

export default function Tarjeta({ titulo, contenido }: Props) {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="font-bold">{titulo}</h3>
      <p>{contenido}</p>
    </div>
  );
}
```

### Tailwind CSS

- Usar clases de Tailwind
- Crear componentes customizados en `globals.css`
- Mobile-first approach

```typescript
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* contenido */}
</div>
```

### Rutas de API

```typescript
// app/api/alimentos/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Lógica
    return NextResponse.json({ data: [] });
  } catch (error) {
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}
```

## Estructura de Carpetas

- `/app` - Rutas y layouts
- `/components` - Componentes React
- `/lib` - Utilidades y helpers
- `/public` - Assets estáticos
- `/styles` - CSS global

## Base de Datos (Supabase)

### Conexión

```typescript
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

### Operaciones CRUD

```typescript
// Leer
const { data, error } = await supabase
  .from("alimentos")
  .select("*");

// Crear
const { data, error } = await supabase
  .from("alimentos")
  .insert([{ nombre: "Manzana", calorias: 52 }]);

// Actualizar
const { data, error } = await supabase
  .from("alimentos")
  .update({ calorias: 55 })
  .eq("id", "123");

// Eliminar
const { error } = await supabase
  .from("alimentos")
  .delete()
  .eq("id", "123");
```

## Workflow de Desarrollo

1. Crear rama: `git checkout -b feature/nombre`
2. Hacer cambios siguiendo convenciones
3. Probar en desarrollo
4. Hacer commit: `git commit -m "Descripción clara"`
5. Crear PR y solicitar review
6. Mergear a main después del review

## Linting y Formato

```bash
npm run lint
```

Configurado con ESLint + Next.js config.

## Debugging

- Usar `console.log()` en desarrollo
- Revisar la consola del navegador
- Usar React DevTools
- Supabase ofrece logging en dashboard

## Recursos

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Supabase Docs](https://supabase.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
