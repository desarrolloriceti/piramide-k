# 🚀 Instrucciones para Subir a GitHub

Git está configurado y listo. Sigue estos pasos:

## Paso 1: Crear Repositorio en GitHub

1. Ve a: https://github.com/new
2. **Repository name**: `piramide-k`
3. **Description**: Piramide K - Nutrición Inteligente
4. **Public** o **Private** (tú eliges)
5. ✅ Click **"Create repository"**

## Paso 2: Conectar y Subir

Copia y pega en PowerShell/Terminal:

```bash
cd C:\PROYECTOS\lapiramidek

# Reemplaza USER_NAME por tu usuario de GitHub
git remote add origin https://github.com/USER_NAME/piramide-k.git
git push -u origin main
```

**Ejemplo:**
```bash
git remote add origin https://github.com/juanperez/piramide-k.git
git push -u origin main
```

## Paso 3: Verificar

Accede a: `https://github.com/YOUR_USER/piramide-k`

Deberías ver:
- ✅ Código completo
- ✅ Documentación (README.md, etc.)
- ✅ 1 commit inicial
- ✅ Branch: `main`

## ✅ Configuración Git

- **Email**: desarrollo@piramidek.com
- **Name**: Piramide K Dev
- **Rama**: main
- **Commits**: 1 (listo para más)

## 🔐 Seguridad

- ✅ `.env.local` NO está incluido (.gitignore)
- ✅ `.env.local.example` está incluido (plantilla)
- ✅ `node_modules/` NO está incluido
- ✅ `.next/` NO está incluido
- ✅ Claves seguras ✓

## 📦 Contenido del Repo

```
piramide-k/
├── 📄 README.md, CLAUDE.md, SETUP.md
├── 📄 4PASOS.md, DEPLOYMENT.md
├── 📁 app/ (Next.js código)
├── 📁 components/ (Componentes React)
├── 📁 lib/ (Utilidades y Supabase)
├── 📁 data/ (alimentos.json con 110 items)
├── 📁 scripts/ (import-alimentos.js)
├── package.json, tsconfig.json
└── .env.local.example
```

## 🎉 ¡Listo!

Una vez subido, podrás:
1. Clonar en otras máquinas
2. Colaborar con otros
3. Integrar con Vercel automáticamente
4. Mantener historial de cambios

---

**Siguiente paso después de GitHub**: DEPLOYMENT.md para Supabase y Vercel
