import { describe, expect, it } from "vitest";

import {
  applyRateUnits,
  effectiveRateUnits,
  simulate,
  standardRateUnits,
  type SimulateInput,
} from "./calculate";
import { formatCents, formatCentsInput, formatRateUnits, parseMoneyToCents } from "./money";
import { taxConfig, type TaxConfig } from "./tax-config";

function input(overrides: Partial<SimulateInput> = {}): SimulateInput {
  return {
    baseCents: 1_000_000,
    year: 2027,
    reduction: "geral",
    regime: "lucro-presumido",
    simplesTreatment: "das",
    ...overrides,
  };
}

describe("alíquotas da CBS", () => {
  it("usa 0,9% em 2026, referência menos 0,1 p.p. em 2027-2028 e a referência depois", () => {
    expect(standardRateUnits(2026)).toBe(900);
    expect(standardRateUnits(2027)).toBe(11_200);
    expect(standardRateUnits(2028)).toBe(11_200);
    expect(standardRateUnits(2029)).toBe(11_300);
    expect(standardRateUnits(2033)).toBe(11_300);
  });

  it("a referência publicada é o cálculo do TCU, 11,3%", () => {
    expect(taxConfig.cbsReferenceRate).toBe(11_300);
    expect(formatRateUnits(taxConfig.cbsReferenceRate)).toBe("11,3%");
  });

  it("reduz 60% para 40% da alíquota e 30% para 70%", () => {
    expect(effectiveRateUnits(2026, 60)).toBe(360);
    expect(effectiveRateUnits(2026, 30)).toBe(630);
    expect(effectiveRateUnits(2026, 100)).toBe(0);
    expect(effectiveRateUnits(2027, 60)).toBe(4_480);
    expect(effectiveRateUnits(2027, 30)).toBe(7_840);
    expect(formatRateUnits(4_480)).toBe("4,48%");
    expect(formatRateUnits(7_840)).toBe("7,84%");
  });

  it("respeita outra referência configurada, com o corte legal do biênio", () => {
    const config: TaxConfig = { ...taxConfig, cbsReferenceRate: 8_800 };
    expect(standardRateUnits(2027, config)).toBe(8_700);
    expect(standardRateUnits(2029, config)).toBe(8_800);
    expect(effectiveRateUnits(2027, 60, config)).toBe(3_480);
  });
});

describe("arredondamento em centavos", () => {
  it("calcula percentuais exatos", () => {
    expect(applyRateUnits(200_000, 900)).toBe(1_800);
    expect(applyRateUnits(100_000, 11_200)).toBe(11_200);
    expect(applyRateUnits(100_000, 11_300)).toBe(11_300);
    expect(applyRateUnits(1_000_000, 3_650)).toBe(36_500);
    expect(applyRateUnits(1_000_000, 9_250)).toBe(92_500);
  });

  it("arredonda half-up", () => {
    expect(applyRateUnits(1_001, 900)).toBe(9);
    expect(applyRateUnits(1_056, 900)).toBe(10);
    expect(applyRateUnits(500, 900)).toBe(5);
  });
});

describe("simulação", () => {
  it("destaca R$ 18,00 em uma operação de R$ 2.000 no teste de 2026", () => {
    const result = simulate(input({ baseCents: 200_000, year: 2026, regime: "lucro-real" }));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.math.amountCents).toBe(1_800);
    expect(result.math.rate.effectiveUnits).toBe(900);
    expect(result.isReferenceOnly).toBe(false);
    expect(result.usesEstimatedReference).toBe(false);
    expect(result.cashNote).toMatch(/dispensado/i);
    expect(result.math.steps.length).toBeGreaterThanOrEqual(4);
  });

  it("aplica redução de 60% sobre os 0,9% de 2026", () => {
    const result = simulate(
      input({ baseCents: 200_000, year: 2026, reduction: "reducao-60" }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.math.amountCents).toBe(720);
    expect(result.math.rate.effectiveUnits).toBe(360);
  });

  it("em 2027 compara a CBS de 11,2% com 3,65% e 9,25%", () => {
    const result = simulate(input({ baseCents: 1_000_000, year: 2027 }));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.math.amountCents).toBe(112_000);
    expect(result.usesEstimatedReference).toBe(true);
    const cumulativo = result.comparison.find((line) => line.id === "cumulativo");
    const naoCumulativo = result.comparison.find((line) => line.id === "nao-cumulativo");
    expect(cumulativo?.amountCents).toBe(36_500);
    expect(cumulativo?.deltaCents).toBe(75_500);
    expect(cumulativo?.matchesRegime).toBe(true);
    expect(naoCumulativo?.amountCents).toBe(92_500);
    expect(naoCumulativo?.deltaCents).toBe(19_500);
    expect(naoCumulativo?.matchesRegime).toBe(false);
  });

  it("no Lucro Real marca o não cumulativo como regime de comparação", () => {
    const result = simulate(input({ regime: "lucro-real", year: 2033 }));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.math.amountCents).toBe(113_000);
    expect(result.comparison.find((line) => line.id === "nao-cumulativo")?.matchesRegime).toBe(
      true,
    );
  });

  it("alíquota zero zera a CBS e não depende da referência", () => {
    const result = simulate(input({ reduction: "zero", year: 2030, baseCents: 9_999_999 }));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.math.amountCents).toBe(0);
    expect(result.usesEstimatedReference).toBe(false);
    expect(result.comparison[0]?.deltaCents).toBeLessThan(0);
  });

  it("não aplica a CBS de teste ao Simples em 2026", () => {
    const result = simulate(
      input({
        regime: "simples",
        year: 2026,
        simplesTreatment: "regime-regular",
        baseCents: 200_000,
      }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.isReferenceOnly).toBe(true);
    expect(result.math.amountCents).toBe(1_800);
    expect(result.comparison.every((line) => line.matchesRegime === false)).toBe(true);
    expect(result.referenceReason).toMatch(/art\. 348/);
  });

  it("trata o Simples no DAS como referência, e o regime regular como CBS devida", () => {
    const das = simulate(input({ regime: "simples", year: 2027, simplesTreatment: "das" }));
    const regular = simulate(
      input({ regime: "simples", year: 2027, simplesTreatment: "regime-regular" }),
    );
    expect(das.ok && regular.ok).toBe(true);
    if (!das.ok || !regular.ok) return;
    expect(das.isReferenceOnly).toBe(true);
    expect(regular.isReferenceOnly).toBe(false);
    expect(das.math.amountCents).toBe(regular.math.amountCents);
    expect(regular.regimeNote).toMatch(/fora do boleto/);
  });

  it("rejeita ano e valor inválidos", () => {
    expect(simulate(input({ year: 2025 })).ok).toBe(false);
    expect(simulate(input({ baseCents: -1 })).ok).toBe(false);
  });
});

describe("valores digitados", () => {
  it("entende o formato brasileiro", () => {
    expect(parseMoneyToCents("10.000,00")).toEqual({ ok: true, cents: 1_000_000 });
    expect(parseMoneyToCents("10.000")).toEqual({ ok: true, cents: 1_000_000 });
    expect(parseMoneyToCents("2000,5")).toEqual({ ok: true, cents: 200_050 });
    expect(parseMoneyToCents("R$ 18,00")).toEqual({ ok: true, cents: 1_800 });
    expect(parseMoneyToCents("10000.50")).toEqual({ ok: true, cents: 1_000_050 });
  });

  it("recusa texto e mais de duas casas", () => {
    expect(parseMoneyToCents("").ok).toBe(false);
    expect(parseMoneyToCents("dez").ok).toBe(false);
    expect(parseMoneyToCents("10,999").ok).toBe(false);
  });

  it("formata de volta para o campo", () => {
    expect(formatCents(112_000)).toBe("R$ 1.120,00");
    expect(formatCentsInput(1_000_000)).toBe("10.000,00");
    expect(formatRateUnits(900)).toBe("0,9%");
    expect(formatRateUnits(3_650)).toBe("3,65%");
    expect(formatRateUnits(0)).toBe("0%");
  });
});
