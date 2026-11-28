import { describe, expect, it } from "vitest";

import { articles, getArticle } from "./articles";
import { formatRateUnits } from "./money";
import { taxConfig } from "./tax-config";

describe("artigos", () => {
  it("publica seis textos com slugs únicos e a referência configurada", () => {
    expect(articles).toHaveLength(6);
    expect(new Set(articles.map((article) => article.slug)).size).toBe(6);

    const reference = formatRateUnits(taxConfig.cbsReferenceRate);
    const aliquota = getArticle("aliquota-da-cbs");
    expect(aliquota).toBeDefined();
    expect(JSON.stringify(aliquota)).toContain(reference);
    expect(aliquota?.sourceIds).toContain("tcu");
    expect(aliquota?.sourceIds).toContain("lc214");
  });
});
