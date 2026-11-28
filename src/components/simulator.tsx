"use client";

import { useState } from "react";

import { ResultPanel } from "@/components/result-panel";
import { simulate } from "@/lib/calculate";
import { formatCentsInput, parseMoneyToCents } from "@/lib/money";
import {
  REDUCTION_COPY,
  REDUCTION_IDS,
  REGIME_COPY,
  REGIME_IDS,
  YEAR_NOTES,
  YEARS,
  type ReductionId,
  type RegimeId,
  type SimplesTreatment,
  type Year,
} from "@/lib/tax-config";

const fieldClass =
  "mt-2 w-full rounded-lg border border-line bg-card px-3 py-3 text-base text-ink shadow-sm";

export function Simulator() {
  const [valor, setValor] = useState("10.000,00");
  const [year, setYear] = useState<Year>(2027);
  const [reduction, setReduction] = useState<ReductionId>("geral");
  const [regime, setRegime] = useState<RegimeId>("lucro-presumido");
  const [simplesTreatment, setSimplesTreatment] = useState<SimplesTreatment>("das");

  const parsed = parseMoneyToCents(valor);
  const result = parsed.ok
    ? simulate({
        baseCents: parsed.cents,
        year,
        reduction,
        regime,
        simplesTreatment,
      })
    : null;

  function normalizeValor() {
    if (!parsed.ok) return;
    setValor(formatCentsInput(parsed.cents));
  }

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.92fr)]">
      <form
        className="rounded-2xl border border-line bg-card p-5 shadow-sm sm:p-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <div>
          <label htmlFor="valor" className="text-sm font-semibold text-ink">
            Valor da operação
          </label>
          <p id="valor-ajuda" className="mt-1 text-sm text-ink-soft">
            Valor sem a CBS. Até 2032, informe também sem PIS, Cofins, ICMS e ISS.
          </p>
          <div className="mt-2 flex items-center rounded-lg border border-line bg-card shadow-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-forest">
            <span className="pl-3 text-base text-ink-soft" aria-hidden>
              R$
            </span>
            <input
              id="valor"
              name="valor"
              inputMode="decimal"
              autoComplete="off"
              value={valor}
              aria-invalid={!parsed.ok}
              aria-describedby={!parsed.ok ? "valor-erro valor-ajuda" : "valor-ajuda"}
              onChange={(event) => setValor(event.target.value)}
              onBlur={normalizeValor}
              className="w-full bg-transparent px-2 py-3 text-lg text-ink outline-none"
            />
          </div>
          {!parsed.ok ? (
            <p id="valor-erro" className="mt-2 text-sm text-clay">
              {parsed.error}
            </p>
          ) : null}
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-ink">Ano</legend>
          <p id="ano-ajuda" className="mt-1 text-sm text-ink-soft">
            {YEAR_NOTES[year]}
          </p>
          <div className="mt-3 grid grid-cols-4 gap-2" role="radiogroup" aria-describedby="ano-ajuda">
            {YEARS.map((item) => {
              const selected = item === year;
              return (
                <label
                  key={item}
                  className={`cursor-pointer rounded-lg border px-2 py-2 text-center text-sm font-semibold focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-forest ${
                    selected
                      ? "border-forest bg-forest text-paper"
                      : "border-line bg-paper text-ink hover:border-forest-mid"
                  }`}
                >
                  <input
                    type="radio"
                    name="ano"
                    value={item}
                    checked={selected}
                    onChange={() => setYear(item)}
                    className="sr-only"
                  />
                  {item}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-6">
          <label htmlFor="reducao" className="text-sm font-semibold text-ink">
            Tipo de atividade ou redução
          </label>
          <select
            id="reducao"
            name="reducao"
            value={reduction}
            onChange={(event) => setReduction(event.target.value as ReductionId)}
            className={fieldClass}
          >
            {REDUCTION_IDS.map((id) => (
              <option key={id} value={id}>
                {REDUCTION_COPY[id].label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-sm leading-6 text-ink-soft">{REDUCTION_COPY[reduction].hint}</p>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-ink">Regime da empresa</legend>
          <div className="mt-3 space-y-2">
            {REGIME_IDS.map((id) => {
              const selected = regime === id;
              return (
                <label
                  key={id}
                  className={`block cursor-pointer rounded-xl border px-3 py-3 ${
                    selected ? "border-forest bg-moss" : "border-line bg-paper"
                  }`}
                >
                  <span className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="regime"
                      value={id}
                      checked={selected}
                      onChange={() => setRegime(id)}
                      className="mt-1"
                    />
                    <span>
                      <span className="block font-semibold text-ink">{REGIME_COPY[id].label}</span>
                      <span className="mt-1 block text-sm leading-6 text-ink-soft">
                        {REGIME_COPY[id].hint}
                      </span>
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {regime === "simples" ? (
          <fieldset className="mt-6">
            <legend className="text-sm font-semibold text-ink">IBS e CBS no Simples</legend>
            <div className="mt-3 space-y-2">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-paper px-3 py-3">
                <input
                  type="radio"
                  name="simples"
                  value="das"
                  checked={simplesTreatment === "das"}
                  onChange={() => setSimplesTreatment("das")}
                  className="mt-1"
                />
                <span>
                  <span className="block font-semibold">Permanecem no DAS</span>
                  <span className="mt-1 block text-sm leading-6 text-ink-soft">
                    Caminho padrão. O simulador não calcula o boleto.
                  </span>
                </span>
              </label>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-paper px-3 py-3">
                <input
                  type="radio"
                  name="simples"
                  value="regime-regular"
                  checked={simplesTreatment === "regime-regular"}
                  onChange={() => setSimplesTreatment("regime-regular")}
                  className="mt-1"
                />
                <span>
                  <span className="block font-semibold">Optei pelo regime regular</span>
                  <span className="mt-1 block text-sm leading-6 text-ink-soft">
                    IBS e CBS por fora do DAS, a partir de 2027. Em 2026 a alíquota de teste continua
                    fora do Simples.
                  </span>
                </span>
              </label>
            </div>
          </fieldset>
        ) : null}

        <p className="mt-6 text-xs leading-5 text-ink-soft">
          A conta é feita no seu navegador. Nenhum valor é enviado. A alíquota cheia de 2027 em
          diante é estimativa.
        </p>
      </form>

      {result && result.ok ? (
        <ResultPanel result={result} />
      ) : (
        <section className="rounded-2xl border border-dashed border-line bg-card p-6 text-ink-soft">
          <h2 className="font-display text-2xl text-ink">Resultado</h2>
          <p className="mt-3 text-sm leading-6">
            {result && !result.ok
              ? result.error
              : "Informe o valor da operação para ver a CBS, o passo a passo e a comparação com o PIS e a Cofins."}
          </p>
        </section>
      )}
    </div>
  );
}
