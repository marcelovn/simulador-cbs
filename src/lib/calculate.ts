import { formatCents, formatRateUnits } from "./money";
import {
  isYear,
  pisCofinsCumulativo,
  pisCofinsNaoCumulativo,
  REDUCTION_COPY,
  REGIME_COPY,
  taxConfig,
  YEAR_NOTES,
  type ReductionId,
  type RegimeId,
  type SimplesTreatment,
  type TaxConfig,
} from "./tax-config";

export interface SimulateInput {
  baseCents: number;
  year: number;
  reduction: ReductionId;
  regime: RegimeId;
  simplesTreatment: SimplesTreatment;
}

export interface RateBreakdown {
  referenceUnits: number | null;
  standardUnits: number;
  effectiveUnits: number;
  reductionPercent: number;
  bienniumCutApplied: boolean;
}

export interface ComparisonLine {
  id: "cumulativo" | "nao-cumulativo";
  label: string;
  detail: string;
  rateUnits: number;
  amountCents: number;
  /** CBS da conta menos este PIS/Cofins. Positivo: a CBS é maior. */
  deltaCents: number;
  matchesRegime: boolean;
}

export interface CalcStep {
  title: string;
  body: string;
}

export interface OperationMath {
  rate: RateBreakdown;
  amountCents: number;
  steps: CalcStep[];
}

export interface SimulationOk {
  ok: true;
  baseCents: number;
  year: number;
  reduction: ReductionId;
  regime: RegimeId;
  simplesTreatment: SimplesTreatment;
  math: OperationMath;
  /**
   * Verdadeiro quando o valor não é o tributo devido pela empresa
   * (Simples dentro do DAS, ou Simples em 2026).
   */
  isReferenceOnly: boolean;
  headline: string;
  referenceReason: string | null;
  cashNote: string;
  comparisonIntro: string;
  comparison: ComparisonLine[];
  regimeNote: string;
  yearNote: string;
  /** A alíquota cheia depende da referência ainda não fixada pelo Senado. */
  usesEstimatedReference: boolean;
}

export interface SimulationErr {
  ok: false;
  error: string;
}

export type SimulationResult = SimulationOk | SimulationErr;

/** Alíquota da CBS no ano, antes da redução de 30%, 60% ou zero. */
export function standardRateUnits(year: number, config: TaxConfig = taxConfig): number {
  if (year === 2026) return config.cbsTestRate2026;
  if (year === 2027 || year === 2028) {
    return Math.max(0, config.cbsReferenceRate - config.cbsBienniumCut);
  }
  return config.cbsReferenceRate;
}

/**
 * Aplica a redução legal sobre a alíquota do ano.
 * Redução de 60% deixa 40% da alíquota; redução de 30% deixa 70%; zero zera.
 * Em 2027 e 2028 o corte de 0,1 p.p. já está na alíquota do ano e também
 * é proporcional, porque a redução incide sobre ela (LC 214/2025, art. 347, § 1º, I).
 */
export function effectiveRateUnits(
  year: number,
  reductionPercent: number,
  config: TaxConfig = taxConfig,
): number {
  const standard = standardRateUnits(year, config);
  const kept = 100 - reductionPercent;
  return Math.round((standard * kept) / 100);
}

/** Aplica alíquota na unidade interna sobre centavos, com arredondamento half-up. */
export function applyRateUnits(baseCents: number, rateUnits: number): number {
  if (!Number.isInteger(baseCents) || !Number.isInteger(rateUnits)) {
    throw new Error("Base e alíquota precisam ser inteiros.");
  }
  const product = BigInt(baseCents) * BigInt(rateUnits);
  const denom = BigInt(100_000);
  const half = denom / BigInt(2);
  const negative = product < BigInt(0);
  const abs = negative ? -product : product;
  const rounded = (abs + half) / denom;
  return Number(negative ? -rounded : rounded);
}

function rateBreakdown(
  year: number,
  reductionPercent: number,
  config: TaxConfig,
): RateBreakdown {
  const bienniumCutApplied = year === 2027 || year === 2028;
  return {
    referenceUnits: year === 2026 ? null : config.cbsReferenceRate,
    standardUnits: standardRateUnits(year, config),
    effectiveUnits: effectiveRateUnits(year, reductionPercent, config),
    reductionPercent,
    bienniumCutApplied,
  };
}

function buildSteps(
  input: SimulateInput,
  rate: RateBreakdown,
  amountCents: number,
  config: TaxConfig,
  referenceOnly: boolean,
): CalcStep[] {
  const base = formatCents(input.baseCents);
  const reduction = REDUCTION_COPY[input.reduction];
  const steps: CalcStep[] = [
    {
      title: "Base de cálculo",
      body: `${base}. A base da CBS é o valor da operação (LC 214/2025, art. 12). A própria CBS e o IBS não entram nessa base. De 2026 a 2032, PIS, Cofins, ICMS e ISS também ficam de fora (art. 12, § 2º). Informe o valor sem esses tributos.`,
    },
  ];

  if (input.year === 2026) {
    steps.push({
      title: "Alíquota de 2026",
      body: `No ano de teste, a CBS é de ${formatRateUnits(config.cbsTestRate2026)}. Esse percentual está na lei (art. 346), não é estimativa.`,
    });
  } else {
    const ref = formatRateUnits(config.cbsReferenceRate);
    steps.push({
      title: "Referência estimada",
      body: `A alíquota de referência usada aqui é ${ref}. É o cálculo do TCU de 28 de outubro de 2026, ainda sujeito à resolução do Senado (art. 349). Não está fixada. A estimativa antiga do Ministério da Fazenda, de julho de 2024, era ${formatRateUnits(config.ministerioFazendaEstimate2024)}.`,
    });
    if (rate.bienniumCutApplied) {
      const cutLabel = formatRateUnits(config.cbsBienniumCut).replace("%", "");
      steps.push({
        title: "Ajuste de 2027 e 2028",
        body: `Nesses dois anos, a alíquota da CBS é a referência menos ${cutLabel} ponto percentual (art. 347). ${ref} menos ${cutLabel} ponto percentual dá ${formatRateUnits(rate.standardUnits)}. Combustíveis do regime específico (arts. 172 a 180) não seguem esse corte; este simulador não cobre esse regime.`,
      });
    } else {
      steps.push({
        title: "Alíquota do ano",
        body: `Em ${input.year} não há o desconto de 0,1 ponto percentual do biênio 2027–2028. A alíquota do ano, antes de redução setorial, é ${formatRateUnits(rate.standardUnits)}.`,
      });
    }
  }

  if (rate.reductionPercent === 0) {
    steps.push({
      title: "Regime geral",
      body: `Sem redução de alíquota. A alíquota efetiva é ${formatRateUnits(rate.effectiveUnits)}.`,
    });
  } else if (rate.reductionPercent === 100) {
    steps.push({
      title: "Alíquota zero",
      body: "A redução escolhida zera a alíquota. A CBS desta operação fica em R$ 0,00, qualquer que seja a referência. Isso só vale se a operação estiver mesmo na lista legal, como a Cesta Básica Nacional (art. 125) ou os casos do art. 143.",
    });
  } else {
    const kept = 100 - rate.reductionPercent;
    steps.push({
      title: reduction.label,
      body: `A lei reduz a alíquota em ${rate.reductionPercent}%, então permanecem ${kept}% dela. ${formatRateUnits(rate.standardUnits)} × ${kept}% = ${formatRateUnits(rate.effectiveUnits)}. A redução não é automática: depende do bem ou serviço e, no caso de 30%, dos requisitos do art. 127.`,
    });
  }

  const formula = `${formatRateUnits(rate.effectiveUnits)} × ${base} = ${formatCents(amountCents)}.`;
  steps.push({
    title: referenceOnly ? "Conta de referência" : "CBS da operação",
    body: referenceOnly
      ? `${formula} Este número mostra a CBS do regime regular. Não é o valor cobrado dentro do Simples Nacional.`
      : `${formula} É o débito bruto desta operação. Créditos de compras e despesas não foram abatidos. No regime não cumulativo, o que se recolhe costuma ser menor do que este débito.`,
  });

  return steps;
}

function comparisonLines(
  baseCents: number,
  cbsCents: number,
  regime: RegimeId,
  config: TaxConfig,
): ComparisonLine[] {
  const cumulativo = pisCofinsCumulativo(config);
  const naoCumulativo = pisCofinsNaoCumulativo(config);
  const cumulativoCents = applyRateUnits(baseCents, cumulativo);
  const naoCumulativoCents = applyRateUnits(baseCents, naoCumulativo);

  return [
    {
      id: "cumulativo",
      label: "PIS/Cofins cumulativo",
      detail: `PIS ${formatRateUnits(config.pisCumulativo)} + Cofins ${formatRateUnits(config.cofinsCumulativo)}. Em regra, é o regime do Lucro Presumido.`,
      rateUnits: cumulativo,
      amountCents: cumulativoCents,
      deltaCents: cbsCents - cumulativoCents,
      matchesRegime: regime === "lucro-presumido",
    },
    {
      id: "nao-cumulativo",
      label: "PIS/Cofins não cumulativo",
      detail: `PIS ${formatRateUnits(config.pisNaoCumulativo)} + Cofins ${formatRateUnits(config.cofinsNaoCumulativo)}. Em regra, é o regime do Lucro Real. O débito cheio ignora créditos.`,
      rateUnits: naoCumulativo,
      amountCents: naoCumulativoCents,
      deltaCents: cbsCents - naoCumulativoCents,
      matchesRegime: regime === "lucro-real",
    },
  ];
}

function isSimplesOutsideRegular(input: SimulateInput): boolean {
  if (input.regime !== "simples") return false;
  if (input.year === 2026) return true;
  return input.simplesTreatment === "das";
}

export function simulate(
  input: SimulateInput,
  config: TaxConfig = taxConfig,
): SimulationResult {
  if (!Number.isInteger(input.baseCents) || input.baseCents < 0) {
    return { ok: false, error: "Informe um valor da operação igual ou maior que zero." };
  }
  if (!isYear(input.year)) {
    return { ok: false, error: "Escolha um ano entre 2026 e 2033." };
  }
  if (!(input.reduction in config.reductions)) {
    return { ok: false, error: "Escolha o tipo de redução da alíquota." };
  }
  if (!REGIME_COPY[input.regime]) {
    return { ok: false, error: "Escolha o regime da empresa." };
  }

  const reductionPercent = config.reductions[input.reduction];
  const rate = rateBreakdown(input.year, reductionPercent, config);
  const amountCents = applyRateUnits(input.baseCents, rate.effectiveUnits);
  const referenceOnly = isSimplesOutsideRegular(input);
  const usesEstimatedReference = input.year !== 2026 && reductionPercent !== 100;

  let headline = "CBS estimada desta operação";
  let referenceReason: string | null = null;
  let cashNote: string;
  let comparisonIntro: string;
  let regimeNote = REGIME_COPY[input.regime].hint;

  if (input.regime === "simples" && input.year === 2026) {
    headline = "CBS de teste não se aplica ao Simples";
    referenceReason =
      "Em 2026, as alíquotas de teste da CBS e do IBS não se aplicam às operações de optante pelo Simples Nacional (LC 214/2025, art. 348, III, “c”). PIS e Cofins seguem dentro do DAS, no anexo e na faixa da empresa. A opção de tirar IBS e CBS do DAS produz efeitos a partir de 2027.";
    cashNote =
      "Não some a CBS de referência ao DAS de 2026. Esse número só mostra o que a mesma operação destacaria no regime regular.";
    comparisonIntro =
      "3,65% e 9,25% são as alíquotas do regime comum. A empresa do Simples não paga esses percentuais à parte: PIS e Cofins já estão no DAS, com alíquota que muda por anexo e faixa.";
    regimeNote =
      "O simulador não calcula o DAS. Para isso é preciso o anexo, a receita bruta de 12 meses e, em alguns anexos, a folha de salários.";
  } else if (input.regime === "simples" && input.simplesTreatment === "das") {
    headline = "No DAS, a CBS não usa esta alíquota";
    referenceReason =
      "Quem permanece no Simples recolhe IBS e CBS dentro do regime único, salvo se optar por apurá-los pelo regime regular (LC 214/2025, art. 41, §§ 2º e 3º). Dentro do DAS não há crédito de IBS e CBS nas próprias compras (art. 47, § 9º, I). O cliente do regime regular pode creditar o equivalente ao tributo pago via Simples (art. 47, § 9º, II).";
    cashNote =
      "O valor de referência é a CBS do regime regular, caso a empresa tivesse optado por apurá-la fora do DAS. Não é o acréscimo do boleto do Simples.";
    comparisonIntro =
      "A comparação com 3,65% e 9,25% serve para enxergar a ordem de grandeza do regime comum. Não é a diferença de caixa do Simples, porque o DAS não destaca PIS e Cofins nessas alíquotas.";
    regimeNote =
      "O percentual de CBS dentro do DAS depende do anexo e da faixa de receita da LC 123/2006. Este simulador não reproduz essas tabelas.";
  } else if (input.year === 2026) {
    headline = "CBS a destacar em 2026";
    cashNote =
      "Quem cumprir as obrigações acessórias fica dispensado de recolher o IBS e a CBS de 2026 (art. 348, § 1º) e continua pagando PIS e Cofins por inteiro (§ 2º). Se a CBS for recolhida, o valor compensa PIS/Cofins do mesmo período ou outro tributo federal, ou pode ser ressarcido (art. 348, I e II). O número acima é o destaque da operação, não um custo novo automático.";
    comparisonIntro =
      "Em 2026 a CBS não substitui o PIS e a Cofins. A tabela só compara o valor destacado com o débito bruto desses dois tributos, para dar escala.";
  } else if (input.reduction === "zero") {
    headline = "CBS desta operação";
    cashNote =
      "Alíquota zero deixa a CBS em R$ 0,00. O fornecedor mantém os créditos das etapas anteriores (art. 52). Quem compra, porém, não se credita de operação com alíquota zero (art. 49). Este simulador não calcula esses créditos.";
    comparisonIntro =
      "PIS e Cofins se extinguem a partir de 2027. A diferença abaixo é entre a CBS (zero, neste caso) e o débito bruto que a mesma base pagaria hoje de PIS/Cofins, sem crédito de insumos.";
    if (input.regime === "simples" && input.simplesTreatment === "regime-regular") {
      regimeNote =
        "Nesta opção, a empresa segue no Simples para os demais tributos do DAS, mas apura IBS e CBS pelo regime regular, fora do boleto único (art. 41, § 3º, e manual da Receita Federal). A CBS abaixo é a do regime regular. Os outros tributos do DAS continuam à parte e não estão nesta conta.";
    }
  } else {
    headline = input.year >= 2027 ? "CBS estimada desta operação" : "CBS desta operação";
    cashNote =
      "A partir de 2027, PIS e Cofins se extinguem e a CBS passa a ser devida. O valor é o débito desta operação, antes de créditos. Compras, despesas e ativos admitidos pela lei geram crédito e reduzem o que se recolhe no período.";
    comparisonIntro =
      "PIS e Cofins se extinguem a partir de 2027. A diferença é entre a CBS estimada e o débito bruto que esta base pagaria hoje. Não é a diferença de caixa da empresa: os créditos de um regime e do outro não são iguais, e esta conta não os abate.";
    if (input.regime === "simples" && input.simplesTreatment === "regime-regular") {
      regimeNote =
        "Nesta opção, a empresa segue no Simples para os demais tributos do DAS, mas apura IBS e CBS pelo regime regular, fora do boleto único (art. 41, § 3º, e manual da Receita Federal). A CBS abaixo é a do regime regular. Os outros tributos do DAS continuam à parte e não estão nesta conta.";
      comparisonIntro =
        "A tabela mostra o PIS/Cofins do regime comum, não a parcela que já vinha no DAS. Use a diferença só como ordem de grandeza. A decisão de optar pelo regime regular depende dos créditos e de quem compra da empresa.";
    }
  }

  return {
    ok: true,
    baseCents: input.baseCents,
    year: input.year,
    reduction: input.reduction,
    regime: input.regime,
    simplesTreatment: input.simplesTreatment,
    math: {
      rate,
      amountCents,
      steps: buildSteps(input, rate, amountCents, config, referenceOnly),
    },
    isReferenceOnly: referenceOnly,
    headline,
    referenceReason,
    cashNote,
    comparisonIntro,
    comparison: comparisonLines(input.baseCents, amountCents, input.regime, config),
    regimeNote,
    yearNote: YEAR_NOTES[input.year],
    usesEstimatedReference,
  };
}
