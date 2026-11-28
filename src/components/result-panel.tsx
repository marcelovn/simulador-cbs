import type { SimulationOk } from "@/lib/calculate";
import { formatCents, formatRateUnits } from "@/lib/money";
import { REDUCTION_COPY } from "@/lib/tax-config";

function describeDelta(deltaCents: number): string {
  if (deltaCents === 0) return "CBS igual a este PIS/Cofins";
  const money = formatCents(Math.abs(deltaCents));
  return deltaCents > 0 ? `CBS fica ${money} a mais` : `CBS fica ${money} a menos`;
}

export function ResultPanel({ result }: { result: SimulationOk }) {
  const rate = result.math.rate;
  const amount = formatCents(result.math.amountCents);
  const badge = result.usesEstimatedReference
    ? "Estimativa: o Senado ainda não fixou a referência"
    : result.reduction === "zero"
      ? "Alíquota zero prevista em lei"
      : "Alíquota de 2026 fixada em lei";

  return (
    <section
      aria-live="polite"
      aria-labelledby="resultado-titulo"
      className={`rounded-2xl border bg-card p-5 shadow-sm sm:p-6 ${
        result.isReferenceOnly ? "border-dashed border-gold-ink/40" : "border-line"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 id="resultado-titulo" className="font-display text-2xl text-ink">
          {result.headline}
        </h2>
        <p className="rounded-full bg-gold px-3 py-1 text-xs font-semibold text-gold-ink">{badge}</p>
      </div>

      {result.isReferenceOnly ? (
        <div className="mt-4 rounded-xl border border-line bg-paper px-4 py-4">
          <p className="text-sm font-semibold text-ink">Não é o valor devido por esta empresa</p>
          <p className="mt-2 text-sm leading-6 text-ink-soft">{result.referenceReason}</p>
          <p className="mt-4 text-xs font-semibold tracking-wide text-ink-soft uppercase">
            Referência, se a operação estivesse no regime regular
          </p>
          <p className="mt-1 font-display text-3xl text-ink-soft">{amount}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {formatRateUnits(rate.effectiveUnits)} sobre {formatCents(result.baseCents)}
            {rate.reductionPercent > 0 && rate.reductionPercent < 100
              ? `, já com a ${REDUCTION_COPY[result.reduction].label.toLowerCase()}`
              : ""}
            . Não some este número ao DAS.
          </p>
        </div>
      ) : (
        <>
          <p className="mt-5 font-display text-5xl leading-none tracking-tight text-forest">{amount}</p>
          <p className="mt-3 text-sm text-ink-soft">
            Débito da operação: {formatRateUnits(rate.effectiveUnits)} sobre {formatCents(result.baseCents)}
            {rate.reductionPercent > 0 && rate.reductionPercent < 100
              ? `, já com a ${REDUCTION_COPY[result.reduction].label.toLowerCase()}`
              : ""}
            .
          </p>
        </>
      )}

      {result.isReferenceOnly ? null : (
        <p className="mt-4 rounded-xl bg-paper px-4 py-3 text-sm leading-6 text-ink">{result.cashNote}</p>
      )}

      <div className="mt-6">
        <h3 className="text-sm font-semibold tracking-wide text-ink uppercase">Passo a passo</h3>
        <ol className="mt-3 space-y-4">
          {result.math.steps.map((step, index) => (
            <li key={step.title} className="grid grid-cols-[auto_1fr] gap-3">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-forest text-sm font-semibold text-paper">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold text-ink">{step.title}</p>
                <p className="mt-1 text-sm leading-6 text-ink-soft">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold tracking-wide text-ink uppercase">
          Comparação com PIS e Cofins de hoje
        </h3>
        <p className="mt-2 text-sm leading-6 text-ink-soft">{result.comparisonIntro}</p>
        <ul className="mt-3 divide-y divide-line rounded-xl border border-line">
          <li className="bg-moss/70 px-3 py-3">
            <p className="text-sm font-semibold text-ink">
              {result.isReferenceOnly ? "CBS de referência" : "CBS desta conta"}
            </p>
            <p className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm text-ink-soft">{formatRateUnits(rate.effectiveUnits)}</span>
              <span className="font-semibold text-ink">{amount}</span>
            </p>
          </li>
          {result.comparison.map((line) => (
            <li key={line.id} className="px-3 py-3">
              <p className="text-sm font-semibold text-ink">{line.label}</p>
              {line.matchesRegime ? (
                <p className="text-xs text-forest-mid">Regime desta empresa, em regra</p>
              ) : result.regime === "simples" ? (
                <p className="text-xs text-ink-soft">Regime comum, não é o DAS</p>
              ) : null}
              <p className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm text-ink-soft">{formatRateUnits(line.rateUnits)}</span>
                <span className="text-sm text-ink">{formatCents(line.amountCents)}</span>
              </p>
              <p
                className={`mt-1 text-sm font-medium ${
                  line.deltaCents > 0 ? "text-clay" : line.deltaCents < 0 ? "text-forest-mid" : "text-ink"
                }`}
              >
                {describeDelta(line.deltaCents)}
              </p>
            </li>
          ))}
        </ul>
        <ul className="mt-3 space-y-1 text-xs leading-5 text-ink-soft">
          {result.comparison.map((line) => (
            <li key={line.id}>{line.detail}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6 rounded-xl border border-line px-4 py-3 text-sm leading-6">
        <p className="font-semibold text-ink">{result.year}</p>
        <p className="mt-1 text-ink-soft">{result.yearNote}</p>
        <p className="mt-2 text-ink-soft">{result.regimeNote}</p>
      </div>

      <p className="mt-4 text-xs leading-5 text-ink-soft">
        Estimativa de uma operação. Não substitui contador e não inclui IBS, ICMS, ISS, IPI,
        Imposto Seletivo nem créditos.
      </p>
    </section>
  );
}
