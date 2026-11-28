interface Props {
  nombre: string;
  calorias: number;
  proteinas: number;
  carbohidratos: number;
  grasas: number;
  categoria: string;
}

export default function AlimentoCard({
  nombre,
  calorias,
  proteinas,
  carbohidratos,
  grasas,
  categoria,
}: Props) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_1px_3px_rgba(45,106,79,0.06)]">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-ink">{nombre}</h3>
        <p className="text-sm text-muted">{categoria}</p>
      </div>

      <div className="rounded-xl bg-surface p-3">
        <p className="text-xs text-muted">Calorías por 100 g</p>
        <p className="text-2xl font-semibold text-brand">{calorias} kcal</p>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-surface p-2 text-center">
          <p className="text-[11px] text-muted">Proteínas</p>
          <p className="font-semibold text-ink">{proteinas}g</p>
        </div>
        <div className="rounded-xl bg-surface p-2 text-center">
          <p className="text-[11px] text-muted">Carbos</p>
          <p className="font-semibold text-ink">{carbohidratos}g</p>
        </div>
        <div className="rounded-xl bg-surface p-2 text-center">
          <p className="text-[11px] text-muted">Grasas</p>
          <p className="font-semibold text-ink">{grasas}g</p>
        </div>
      </div>
    </div>
  );
}
