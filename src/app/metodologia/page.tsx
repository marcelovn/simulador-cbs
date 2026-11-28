import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { formatRateUnits } from "@/lib/money";
import {
  CONFIG_AS_OF_LABEL,
  pisCofinsCumulativo,
  pisCofinsNaoCumulativo,
  SOURCES,
  taxConfig,
} from "@/lib/tax-config";

const title = "Metodologia do simulador de CBS";
const description =
  "Como o Simulador CBS calcula a contribuição, quais alíquotas são de lei, qual referência é estimativa e o que a conta não faz.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/metodologia" },
  openGraph: { title, description, url: "/metodologia", locale: "pt_BR", type: "website" },
};

const reference = formatRateUnits(taxConfig.cbsReferenceRate);
const biennium = formatRateUnits(taxConfig.cbsReferenceRate - taxConfig.cbsBienniumCut);
const testRate = formatRateUnits(taxConfig.cbsTestRate2026);
const fazenda = formatRateUnits(taxConfig.ministerioFazendaEstimate2024);

export default function MethodologyPage() {
  return (
    <div className="pb-16">
      <PageHeader
        eyebrow={`Atualizado em ${CONFIG_AS_OF_LABEL}`}
        title="Metodologia"
        lede="A conta é curta de propósito. Cada percentual ou é de lei, ou está marcado como estimativa. O arquivo src/lib/tax-config.ts é o único lugar da alíquota de referência."
      />
      <div className="mx-auto mt-8 max-w-3xl space-y-6 px-4 text-base leading-7">
        <section>
          <h2 className="font-display text-3xl">Fórmula</h2>
          <p className="mt-3">
            CBS = alíquota efetiva × valor da operação. O valor é a base do art. 12 da LC
            214/2025. A própria CBS e o IBS não entram na base. De 2026 a 2032, PIS, Cofins, ICMS e
            ISS também não entram. O arredondamento é para o centavo mais próximo, com meio centavo
            para cima.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl">Alíquota do ano</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              2026: {testRate}, art. 346. Não é estimativa. Quem cumpre as obrigações acessórias
              fica dispensado de recolher (art. 348, § 1º).
            </li>
            <li>
              2027 e 2028: referência menos 0,1 ponto percentual (art. 347). Com a referência atual,{" "}
              {biennium}. O corte é proporcional quando já existe redução de alíquota.
            </li>
            <li>
              2029 a 2033: a referência cheia, hoje {reference}. A lei manda recalcular a referência
              ao longo da transição. Repetir o mesmo percentual nesses anos é simplificação, até
              cada resolução existir.
            </li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-3xl">A referência de {reference}</h2>
          <p className="mt-3">
            Em 28 de outubro de 2026 o TCU calculou {reference} como alíquota de referência da CBS.
            O tribunal registrou que o percentual não é, necessariamente, o que será cobrado. O
            Senado fixa a referência por resolução (art. 349). Até lá, o simulador trata {reference}{" "}
            como estimativa. A simulação do Ministério da Fazenda de julho de 2024, de {fazenda}{" "}
            para a CBS, não entra na conta: era um exercício anterior, junto de um IBS de 17,7%.
          </p>
          <p className="mt-3">
            Redução de 30% deixa 70% da alíquota do ano. Redução de 60% deixa 40%. Alíquota zero
            zera o resultado e não depende da referência. O simulador não confere NCM, NBS nem os
            requisitos do art. 127. Quem escolhe a redução afirma o enquadramento.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl">PIS e Cofins</h2>
          <p className="mt-3">
            A comparação usa {formatRateUnits(pisCofinsCumulativo())} (
            {formatRateUnits(taxConfig.pisCumulativo)} de PIS +{" "}
            {formatRateUnits(taxConfig.cofinsCumulativo)} de Cofins) e{" "}
            {formatRateUnits(pisCofinsNaoCumulativo())} (
            {formatRateUnits(taxConfig.pisNaoCumulativo)} +{" "}
            {formatRateUnits(taxConfig.cofinsNaoCumulativo)}). Em regra, o primeiro acompanha o
            Lucro Presumido e o segundo o Lucro Real. Nenhum dos dois abate crédito. A diferença
            mostrada é só entre débitos da mesma base.
          </p>
        </section>
        <section>
          <h2 className="font-display text-3xl">O que fica de fora</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>IBS, ICMS, ISS, IPI e Imposto Seletivo.</li>
            <li>Créditos de entradas, estoque, ativo e uso pessoal.</li>
            <li>DAS do Simples e guia do MEI. No DAS, o número exibido é referência.</li>
            <li>Regimes específicos, entre eles combustíveis dos arts. 172 a 180.</li>
            <li>Redutor de compras da administração pública calculado pelo TCU.</li>
            <li>Preço por dentro, margem e formação de preço de venda.</li>
          </ul>
        </section>
        <section>
          <h2 className="font-display text-3xl">Fontes</h2>
          <ul className="mt-3 space-y-2 text-sm leading-6">
            {SOURCES.map((source) => (
              <li key={source.id}>
                <a
                  href={source.url}
                  className="text-forest-mid underline-offset-2 hover:underline"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
