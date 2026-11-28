interface Props {
  imc: number;
  categoria: "Bajo peso" | "Normal" | "Sobrepeso" | "Obeso";
}

const SEGMENTOS = [
  { clave: "Bajo peso", color: "#7EB8C9", desde: 15, hasta: 18.5 },
  { clave: "Normal", color: "#2D6A4F", desde: 18.5, hasta: 25 },
  { clave: "Sobrepeso", color: "#D4A017", desde: 25, hasta: 30 },
  { clave: "Obeso", color: "#C05746", desde: 30, hasta: 40 },
] as const;

export default function GaugeIMC({ imc, categoria }: Props) {
  const min = 15;
  const max = 40;
  const acotado = Math.min(max, Math.max(min, imc));
  const posicion = ((acotado - min) / (max - min)) * 100;
  const color =
    SEGMENTOS.find((s) => s.clave === categoria)?.color ?? "#2D6A4F";

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-muted">Índice de masa corporal</p>
          <p className="text-4xl font-semibold tracking-tight" style={{ color }}>
            {imc.toFixed(1)}
          </p>
        </div>
        <p className="rounded-full px-3 py-1 text-sm font-semibold" style={{ background: `${color}18`, color }}>
          {categoria}
        </p>
      </div>

      <div className="relative pt-6">
        <div
          className="absolute top-0 -translate-x-1/2 text-xs font-semibold text-ink"
          style={{ left: `${posicion}%` }}
        >
          {imc.toFixed(1)}
        </div>
        <div
          className="absolute top-4 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white shadow"
          style={{ left: `${posicion}%`, background: color }}
        />
        <div className="flex h-3 overflow-hidden rounded-full">
          {SEGMENTOS.map((segmento) => {
            const ancho = ((segmento.hasta - segmento.desde) / (max - min)) * 100;
            return (
              <div
                key={segmento.clave}
                style={{ width: `${ancho}%`, background: segmento.color }}
              />
            );
          })}
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-muted">
          <span>15</span>
          <span>18.5</span>
          <span>25</span>
          <span>30</span>
          <span>40</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        {SEGMENTOS.map((segmento) => (
          <span
            key={segmento.clave}
            className="inline-flex items-center gap-1.5 text-[11px] text-muted"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: segmento.color }}
            />
            {segmento.clave}
          </span>
        ))}
      </div>
    </div>
  );
}
