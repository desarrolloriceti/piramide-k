"use client";

import { useState } from "react";
import {
  calcularIMC,
  categoriaIMC,
  calcularCaloriasDiarias,
  distribuirMacros,
} from "@/lib/utils";
import ResultadoIMC from "./ResultadoIMC";
import CampoFlotante from "./CampoFlotante";

interface DatosCalculadora {
  peso: number | "";
  altura: number | "";
  sexo: "hombre" | "mujer" | "";
  edad: number | "";
  actividad: "sedentario" | "ligero" | "moderado" | "intenso";
}

interface ResultadoCalculo {
  imc: number;
  categoria: "Bajo peso" | "Normal" | "Sobrepeso" | "Obeso";
  calorias: number;
  macros: {
    proteinas: number;
    carbohidratos: number;
    grasas: number;
  };
}

export default function CalculadoraIMC() {
  const [datos, setDatos] = useState<DatosCalculadora>({
    peso: "",
    altura: "",
    sexo: "",
    edad: "",
    actividad: "moderado",
  });

  const [resultado, setResultado] = useState<ResultadoCalculo | null>(null);
  const [error, setError] = useState<string>("");
  const [cargando, setCargando] = useState(false);

  const validarDatos = (): boolean => {
    setError("");

    if (!datos.peso || datos.peso <= 0) {
      setError("Ingresa un peso válido (mayor a 0)");
      return false;
    }

    if (!datos.altura || datos.altura <= 0) {
      setError("Ingresa una altura válida (mayor a 0)");
      return false;
    }

    if (!datos.sexo) {
      setError("Selecciona tu género");
      return false;
    }

    if (!datos.edad || datos.edad < 1 || datos.edad > 120) {
      setError("Ingresa una edad válida (1-120)");
      return false;
    }

    return true;
  };

  const handleCalcular = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validarDatos()) {
      return;
    }

    try {
      setCargando(true);

      const imcCalculado = calcularIMC(
        datos.peso as number,
        datos.altura as number
      );
      const categImC = categoriaIMC(imcCalculado);

      const caloriasCalculadas = calcularCaloriasDiarias(
        datos.peso as number,
        (datos.altura as number) * 100,
        datos.edad as number,
        datos.sexo as "hombre" | "mujer",
        datos.actividad
      );

      const macrosCalculados = distribuirMacros(
        caloriasCalculadas,
        "balanceada"
      );

      setResultado({
        imc: imcCalculado,
        categoria: categImC,
        calorias: caloriasCalculadas,
        macros: macrosCalculados,
      });

      setError("");
    } catch (err) {
      setError("Error al calcular. Intenta de nuevo.");
      console.error("Error en cálculo:", err);
    } finally {
      setCargando(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setDatos((prev) => ({
      ...prev,
      [name]:
        name === "peso" || name === "altura" || name === "edad"
          ? value === ""
            ? ""
            : parseFloat(value)
          : value,
    }));
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8">
      <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(45,106,79,0.06)] md:p-8">
        <h2 className="text-2xl font-semibold text-ink">Calculadora de IMC</h2>
        <p className="mt-1 mb-6 text-sm text-muted">
          Ingresa tus datos para calcular tu Índice de Masa Corporal y recibir
          un plan nutricional personalizado.
        </p>

        <form onSubmit={handleCalcular} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <CampoFlotante
              id="peso"
              name="peso"
              label="Peso (kg)"
              type="number"
              value={datos.peso}
              onChange={handleChange}
              min="1"
              step="0.1"
              required
            />
            <CampoFlotante
              id="altura"
              name="altura"
              label="Altura (metros)"
              type="number"
              value={datos.altura}
              onChange={handleChange}
              min="0.5"
              max="2.5"
              step="0.01"
              required
            />
            <CampoFlotante
              id="edad"
              name="edad"
              label="Edad (años)"
              type="number"
              value={datos.edad}
              onChange={handleChange}
              min="1"
              max="120"
              required
            />
            <div className="relative">
              <select
                id="sexo"
                name="sexo"
                value={datos.sexo}
                onChange={handleChange}
                required
                className="peer w-full appearance-none rounded-xl border border-line bg-white px-4 pb-2 pt-5 text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
              >
                <option value=""></option>
                <option value="hombre">Hombre</option>
                <option value="mujer">Mujer</option>
              </select>
              <label
                htmlFor="sexo"
                className={`pointer-events-none absolute left-4 text-sm transition-all ${
                  datos.sexo
                    ? "top-1.5 text-[11px] font-medium text-brand"
                    : "top-3.5 text-muted peer-focus:top-1.5 peer-focus:text-[11px] peer-focus:font-medium peer-focus:text-brand"
                }`}
              >
                Género
              </label>
            </div>
          </div>

          <div className="relative">
            <select
              id="actividad"
              name="actividad"
              value={datos.actividad}
              onChange={handleChange}
              className="peer w-full appearance-none rounded-xl border border-line bg-white px-4 pb-2 pt-5 text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand-light"
            >
              <option value="sedentario">Sedentario (poco o sin ejercicio)</option>
              <option value="ligero">Ligero (1-3 días/semana)</option>
              <option value="moderado">Moderado (3-5 días/semana)</option>
              <option value="intenso">Intenso (6-7 días/semana)</option>
            </select>
            <label
              htmlFor="actividad"
              className="pointer-events-none absolute left-4 top-1.5 text-[11px] font-medium text-brand"
            >
              Nivel de actividad
            </label>
          </div>

          {error && (
            <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={cargando}
            className="w-full rounded-xl bg-brand px-6 py-3.5 font-semibold text-white transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            {cargando ? "Calculando..." : "Calcular IMC"}
          </button>
        </form>
      </div>

      {resultado && (
        <ResultadoIMC
          resultado={resultado}
          datosUsuario={{
            peso: datos.peso as number,
            altura: datos.altura as number,
            sexo: datos.sexo as "hombre" | "mujer",
            edad: datos.edad as number,
            actividad: datos.actividad,
          }}
        />
      )}
    </div>
  );
}
