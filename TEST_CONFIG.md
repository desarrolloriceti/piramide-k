# 🧪 Configuración de Tests - Piramide K

Documentación de la configuración de Jest y Testing Library para Piramide K.

---

## 📋 Setup

### Dependencias Instaladas

```bash
✅ jest@30.5.2 - Test runner
✅ ts-jest@29.4.15 - TypeScript support para Jest
✅ @testing-library/react@16.3.3 - React testing utilities
✅ @testing-library/jest-dom - Custom matchers
✅ @types/jest@30.0.0 - TypeScript types para Jest
```

### Archivos de Configuración

| Archivo | Propósito |
|---------|-----------|
| `jest.config.js` | Configuración principal de Jest |
| `jest.setup.js` | Setup inicial (imports) |
| `tsconfig.json` | TypeScript config (excluye tests) |
| `.eslintignore` | ESLint excluye tests |

---

## 🏗️ Estructura

```
lapiramidek/
├── __tests__/
│   ├── components/
│   │   └── CalculadoraIMC.test.tsx
│   └── lib/
│       └── utils.test.ts
│
├── jest.config.js
├── jest.setup.js
└── tsconfig.json (actualizado)
```

---

## 🔧 Configuración TypeScript

### tsconfig.json

```json
{
  "compilerOptions": {
    "types": ["jest", "@testing-library/jest-dom"],
    ...
  },
  "exclude": [
    "node_modules",
    "__tests__",
    "**/*.test.ts",
    "**/*.test.tsx",
    "**/*.spec.ts",
    "**/*.spec.tsx"
  ]
}
```

**Beneficios:**
- ✅ Tests NO se incluyen en el build de producción
- ✅ Vercel no falla compilando tests
- ✅ Jest aun puede ejecutar los tests
- ✅ TypeScript reconoce tipos de Jest

---

## 🧪 Ejecutar Tests

### Local

```bash
# Ejecutar todos los tests
npm test

# Watch mode (re-ejecuta en cambios)
npm run test:watch

# Con cobertura
npm run test:coverage
```

### En Vercel/Producción

Los tests:
- ❌ NO se compilan
- ❌ NO se incluyen en el bundle
- ✅ La aplicación funciona normalmente

---

## 📝 Escribir Tests

### Estructura AAA

```typescript
describe('MiComponente', () => {
  it('debe renderizar correctamente', () => {
    // Arrange: Setup
    render(<MiComponente />);
    
    // Act: Acción
    const titulo = screen.getByText('Título');
    
    // Assert: Verificación
    expect(titulo).toBeInTheDocument();
  });
});
```

### Imports Comunes

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
```

---

## 🔄 Flujo de Tests

```
npm test
  ↓
jest.config.js carga
  ↓
jest.setup.js ejecuta
  ↓
busca archivos en __tests__/
  ↓
ejecuta *.test.ts y *.test.tsx
  ↓
reporta resultados
```

---

## ✅ Build de Producción (Vercel)

Cuando haces push a Vercel:

```
1. next build
   - Compila TypeScript según tsconfig.json
   - Excluye __tests__/ (por exclude)
   - Excluye *.test.* (por exclude)
   
2. Genera output HTML/JS
   - Sin tests
   - Sin tipos de Jest
   - Compilación exitosa ✓
```

---

## 🎯 Tipos de Tests

### Unitarios (en `__tests__/lib/`)

Pruebas de funciones individuales:

```typescript
// utils.test.ts
describe('calcularIMC', () => {
  it('debe calcular correctamente', () => {
    expect(calcularIMC(70, 1.75)).toBe(22.86);
  });
});
```

### De Componentes (en `__tests__/components/`)

Pruebas de componentes React:

```typescript
// CalculadoraIMC.test.tsx
describe('CalculadoraIMC', () => {
  it('debe renderizar el formulario', () => {
    render(<CalculadoraIMC />);
    expect(screen.getByLabelText(/Peso/i)).toBeInTheDocument();
  });
});
```

---

## 📊 Cobertura

```bash
npm run test:coverage
```

Genera reporte en `coverage/`

**Objetivos:**
- Statements: 80%+
- Branches: 75%+
- Functions: 80%+
- Lines: 80%+

---

## 🆘 Troubleshooting

### "Cannot find module '@testing-library/jest-dom'"

```bash
npm install --save-dev @testing-library/jest-dom
```

### "ReferenceError: describe is not defined"

Asegura que `jest.setup.js` existe y está configurado.

### Tests no se ejecutan

```bash
# Verificar jest.config.js
npm test -- --showConfig

# Ejecutar con verbose
npm test -- --verbose
```

### "Type 'jest' has no exported member"

```bash
npm install --save-dev @types/jest
```

---

## 📚 Recursos

- [Jest Docs](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [TypeScript + Jest](https://jestjs.io/docs/getting-started#using-typescript)

---

## ✨ Resumen

| Aspecto | Configuración |
|---------|----------------|
| **Tests** | Ejecutan con `npm test` |
| **Build** | Excluye tests automáticamente |
| **Vercel** | No falla por tipos de Jest |
| **Coverage** | 80%+ objetivo |
| **TypeScript** | Tipos incluidos |

---

**¡Tests configurados correctamente!** 🎉
