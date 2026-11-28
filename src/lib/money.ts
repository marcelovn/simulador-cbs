/** Formata centavos inteiros em reais: 112000 → "R$ 1.120,00". */
export function formatCents(cents: number): string {
  if (!Number.isInteger(cents)) {
    throw new Error("Centavos precisam ser inteiros.");
  }
  const sign = cents < 0 ? "−" : "";
  const abs = Math.abs(cents);
  const reais = Math.floor(abs / 100);
  const frac = abs % 100;
  const reaisFmt = reais.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}R$ ${reaisFmt},${frac.toString().padStart(2, "0")}`;
}

/**
 * Formata a unidade interna (milésimos de ponto percentual).
 * 11_300 → "11,3%". 900 → "0,9%". 4_480 → "4,48%". 0 → "0%".
 */
export function formatRateUnits(units: number): string {
  if (!Number.isInteger(units)) {
    throw new Error("Alíquota precisa ser inteira na unidade interna.");
  }
  const sign = units < 0 ? "−" : "";
  const abs = Math.abs(units);
  const whole = Math.floor(abs / 1000);
  const frac = (abs % 1000).toString().padStart(3, "0").replace(/0+$/, "");
  if (!frac) return `${sign}${whole}%`;
  return `${sign}${whole},${frac}%`;
}

const MAX_CENTS = 1_000_000_000_000;

export type ParseMoneyResult =
  | { ok: true; cents: number }
  | { ok: false; error: string };

/**
 * Aceita valor digitado em português: "10.000,00", "10000,5", "10000.50"
 * e milhar sem centavos: "10.000".
 */
export function parseMoneyToCents(raw: string): ParseMoneyResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: "Informe o valor da operação." };
  }

  let normalized = trimmed.replace(/\s/g, "");
  if (normalized.startsWith("R$")) {
    normalized = normalized.slice(2).trim();
  }

  if (normalized.includes(",")) {
    normalized = normalized.replace(/\./g, "").replace(",", ".");
  } else if (/^\d{1,3}(\.\d{3})+$/.test(normalized)) {
    normalized = normalized.replace(/\./g, "");
  }

  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
    return {
      ok: false,
      error: "Use um valor em reais, com até duas casas decimais. Exemplo: 10.000,00.",
    };
  }

  const [reaisPart, fracPart = ""] = normalized.split(".");
  const reais = Number(reaisPart);
  const frac = Number(fracPart.padEnd(2, "0"));
  if (!Number.isSafeInteger(reais) || !Number.isSafeInteger(frac)) {
    return { ok: false, error: "Valor acima do limite deste simulador." };
  }

  const cents = reais * 100 + frac;
  if (!Number.isSafeInteger(cents) || cents > MAX_CENTS) {
    return { ok: false, error: "Informe um valor de até R$ 10 bilhões." };
  }

  return { ok: true, cents };
}

/** "1000000" centavos → "10.000,00", sem o símbolo. */
export function formatCentsInput(cents: number): string {
  return formatCents(cents).replace("R$ ", "").replace("−", "-");
}
