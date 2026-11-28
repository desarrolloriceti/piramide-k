# Piramide K - Nutrición Inteligente

## Descripción del Proyecto

Piramide K es una aplicación web Next.js que ofrece planificación nutricional personalizada basada en datos científicos.

## Stack Tecnológico

- **Frontend**: Next.js 15+ con TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **UI Components**: Custom components con Tailwind
- **API**: Next.js API Routes
- **Database**: Supabase PostgreSQL

## Estructura del Proyecto

```
lapiramidek/
├── CLAUDE.md                 # Este archivo
├── agents/
│   ├── develop.md           # Guía de desarrollo
│   └── testing.md           # Guía de testing
├── app/
│   ├── layout.tsx           # Layout global
│   ├── page.tsx             # Página principal
│   └── api/                 # Rutas de API
├── data/
│   └── alimentos.json       # Base de datos de alimentos
├── public/                  # Archivos estáticos
├── components/              # Componentes React
├── lib/                     # Utilidades y helpers
├── styles/                  # Estilos Tailwind
├── package.json
├── tsconfig.json
├── next.config.js
├── tailwind.config.js
└── supabase/               # Configuración de Supabase
```

## Configuración Inicial

### Requisitos
- Node.js 18+
- npm o yarn
- Cuenta Supabase

### Variables de Entorno

Crear `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_service_role_key
```

## Instalación y Desarrollo

```bash
npm install
npm run dev
```

Accede a `http://localhost:3000`

## Scripts Disponibles

- `npm run dev` - Desarrollo con hot reload
- `npm run build` - Compilar para producción
- `npm start` - Correr servidor producción
- `npm run lint` - Linting del código

## Características Principales

- 📊 Análisis nutricional personalizado
- 🥗 Base de datos amplia de alimentos
- 📱 Interfaz responsive
- 🔐 Autenticación con Supabase
- 💾 Almacenamiento en PostgreSQL

## Documentación

Consulta los archivos en la carpeta `agents/` para:
- **develop.md**: Pautas de desarrollo y convenciones
- **testing.md**: Estrategia de testing y QA
