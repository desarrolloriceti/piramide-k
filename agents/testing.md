# Guía de Testing - Piramide K

## Estrategia de Testing

Piramide K implementa un enfoque de pruebas piramidal:
- **Unitarias** (base): Pruebas de funciones y componentes aislados
- **Integración** (medio): Pruebas de flujos entre componentes
- **E2E** (tope): Pruebas de usuario completas

## Setup Inicial

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
npm install --save-dev cypress
```

## Testing Unitario

### Componentes React

```typescript
// __tests__/components/Tarjeta.test.tsx
import { render, screen } from "@testing-library/react";
import Tarjeta from "@/components/Tarjeta";

describe("Tarjeta Component", () => {
  it("renderiza el título correctamente", () => {
    render(<Tarjeta titulo="Test" contenido="Contenido" />);
    expect(screen.getByText("Test")).toBeInTheDocument();
  });

  it("renderiza el contenido", () => {
    render(<Tarjeta titulo="Test" contenido="Contenido prueba" />);
    expect(screen.getByText("Contenido prueba")).toBeInTheDocument();
  });
});
```

### Funciones Utilidad

```typescript
// lib/calculos.ts
export function calcularIMC(peso: number, altura: number): number {
  return peso / (altura * altura);
}

// __tests__/lib/calculos.test.ts
import { calcularIMC } from "@/lib/calculos";

describe("calcularIMC", () => {
  it("calcula correctamente", () => {
    expect(calcularIMC(70, 1.75)).toBeCloseTo(22.86, 2);
  });
});
```

## Testing de API Routes

```typescript
// __tests__/api/alimentos.test.ts
import { GET } from "@/app/api/alimentos/route";
import { NextRequest } from "next/server";

describe("GET /api/alimentos", () => {
  it("retorna lista de alimentos", async () => {
    const request = new NextRequest("http://localhost:3000/api/alimentos");
    const response = await GET(request);
    const data = await response.json();
    
    expect(response.status).toBe(200);
    expect(Array.isArray(data.alimentos)).toBe(true);
  });
});
```

## Testing E2E con Cypress

```typescript
// cypress/e2e/alimentos.cy.ts
describe("Página de Alimentos", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000/alimentos");
  });

  it("carga la lista de alimentos", () => {
    cy.get("[data-testid='alimentos-list']").should("be.visible");
  });

  it("busca alimentos por nombre", () => {
    cy.get("[data-testid='search-input']").type("manzana");
    cy.get("[data-testid='alimentos-list']").should("contain", "manzana");
  });

  it("abre detalles de alimento", () => {
    cy.get("[data-testid='alimento-item']").first().click();
    cy.get("[data-testid='alimento-details']").should("be.visible");
  });
});
```

## Configuración Jest

```javascript
// jest.config.js
const nextJest = require("next/jest");

const createJestConfig = nextJest({
  dir: "./",
});

module.exports = createJestConfig({
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
});
```

```javascript
// jest.setup.js
import "@testing-library/jest-dom";
```

## Configuración Cypress

```javascript
// cypress.config.ts
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    setupNodeEvents(on, config) {
      // implementación de plugins
    },
  },
});
```

## Cobertura de Tests

```bash
npm run test -- --coverage
```

Objetivos de cobertura:
- Funciones: 80%+
- Branches: 75%+
- Statements: 80%+
- Lines: 80%+

## CI/CD Testing

### GitHub Actions

```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: "18"
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run test:e2e
```

## Checklist de Testing

Antes de mergear a main:

- [ ] Tests unitarios pasan (90%+ cobertura)
- [ ] Tests integración pasan
- [ ] Tests E2E pasan en staging
- [ ] No hay warnings de console
- [ ] Performance OK
- [ ] Accesibilidad validada
- [ ] Cross-browser testing completado

## Tips y Mejores Prácticas

1. **Nombres descriptivos**: Describe qué se prueba
2. **Una asertción por test**: Tests simples y enfocados
3. **AAA Pattern**: Arrange, Act, Assert
4. **Mocks**: Mockear Supabase en tests unitarios
5. **Fixtures**: Usar datos de prueba consistentes
6. **Aislamiento**: Tests independientes entre sí

## Debugging Tests

```bash
# Debug con VS Code
node --inspect-brk node_modules/.bin/jest --runInBand

# Ver qué se renderiza
import { render } from "@testing-library/react";
const { debug } = render(<Component />);
debug(); // Imprime el HTML
```

## Recursos

- [Jest Docs](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Cypress Docs](https://docs.cypress.io/)
- [Next.js Testing](https://nextjs.org/docs/testing)
