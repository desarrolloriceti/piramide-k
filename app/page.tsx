import CalculadoraIMC from "@/components/CalculadoraIMC";
import PiramideAlimentaria from "@/components/PiramideAlimentaria";

export default function Home() {
  return (
    <div>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-16">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-light">
              Plan nutricional personalizado
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-ink md:text-5xl">
              Conoce tu IMC y arma tu menú de la semana
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-muted md:text-lg">
              Calcula tu índice de masa corporal, elige los alimentos que sí
              comes y recibe un plan de 7 días con porciones ajustadas a tu
              requerimiento calórico.
            </p>
          </div>
          <div className="flex justify-center">
            <PiramideAlimentaria className="w-full max-w-xs md:max-w-sm" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12">
        <section className="grid gap-5 md:grid-cols-3">
          <article className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(45,106,79,0.06)]">
            <h2 className="mb-2 text-lg font-semibold text-ink">
              Evaluación clínica
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              El IMC se calcula con la fórmula de la OMS y se traduce a un plan
              calórico de 1400, 1800 o 2000 kcal.
            </p>
          </article>
          <article className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(45,106,79,0.06)]">
            <h2 className="mb-2 text-lg font-semibold text-ink">
              Alimentos equivalentes
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Selecciona favoritos por grupo: cereales, verduras, proteínas,
              frutas y grasas, con raciones definidas.
            </p>
          </article>
          <article className="rounded-2xl border border-line bg-white p-6 shadow-[0_1px_3px_rgba(45,106,79,0.06)]">
            <h2 className="mb-2 text-lg font-semibold text-ink">Menú semanal</h2>
            <p className="text-sm leading-relaxed text-muted">
              El sistema arma desayuno, colaciones, comida y cena para cada día,
              respetando las porciones del plan.
            </p>
          </article>
        </section>

        <section id="calculadora">
          <CalculadoraIMC />
        </section>
      </div>
    </div>
  );
}
