import type { Metadata } from "next";
import Link from "next/link";

import { AdSlot, LeadCaptureSlot } from "@/components/future-slots";
import { JsonLd } from "@/components/json-ld";
import { Simulator } from "@/components/simulator";
import { articles } from "@/lib/articles";
import { homeFaq } from "@/lib/faq";
import { formatRateUnits } from "@/lib/money";
import { SITE_URL, taxConfig } from "@/lib/tax-config";

const title = "Simulador de CBS: calcule a contribuição da reforma";
const description =
  "Calcule a CBS de 2026 a 2033 por valor, redução de alíquota e regime da empresa. Compare com o PIS/Cofins de 3,65% e 9,25% e veja o passo a passo.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    locale: "pt_BR",
    type: "website",
  },
};

const reference = formatRateUnits(taxConfig.cbsReferenceRate);
const biennium = formatRateUnits(taxConfig.cbsReferenceRate - taxConfig.cbsBienniumCut);
const testRate = formatRateUnits(taxConfig.cbsTestRate2026);

export default function HomePage() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Simulador de CBS",
      url: SITE_URL,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      inLanguage: "pt-BR",
      description,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "BRL",
      },
      isAccessibleForFree: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: homeFaq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
          <p className="text-sm font-semibold tracking-wide text-forest-mid uppercase">
            Contribuição sobre Bens e Serviços
          </p>
          <h1 className="mt-2 max-w-3xl font-display text-4xl leading-tight text-ink sm:text-5xl">
            Simulador de CBS
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-ink-soft">
            Veja a CBS de uma operação entre 2026 e 2033 e compare com o PIS e a Cofins de hoje. Em
            2026 a alíquota é {testRate}, de lei. De 2027 em diante o site usa a referência
            estimada de {reference} (cálculo do TCU em 28/10/2026, ainda sem resolução do Senado).
            Em 2027 e 2028 a lei tira 0,1 ponto percentual, e o regime geral fica em {biennium}.
          </p>
          <Simulator />
        </div>
      </section>

      <AdSlot placement="home-after-simulator" />

      <section className="mx-auto max-w-6xl px-4 py-12" aria-labelledby="limites-titulo">
        <h2 id="limites-titulo" className="font-display text-3xl text-ink">
          O que esta conta faz e o que ela deixa de fora
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-line bg-card p-5">
            <h3 className="font-semibold text-ink">Débito de uma operação</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              A CBS é calculada por fora, sobre o valor informado, com a alíquota do ano e a
              redução que você escolher. O passo a passo mostra cada fator.
            </p>
          </article>
          <article className="rounded-2xl border border-line bg-card p-5">
            <h3 className="font-semibold text-ink">PIS e Cofins no débito bruto</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              A comparação usa 3,65% no cumulativo e 9,25% no não cumulativo. Não abate crédito de
              insumo. No Lucro Real e na CBS, o recolhimento do mês costuma ser menor que o débito
              da venda.
            </p>
          </article>
          <article className="rounded-2xl border border-line bg-card p-5">
            <h3 className="font-semibold text-ink">Fora do simulador</h3>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              IBS, ICMS, ISS, IPI, Imposto Seletivo, DAS do Simples, regimes de combustíveis,
              serviços financeiros e imóveis. A referência cheia continua estimada.
            </p>
          </article>
        </div>
      </section>

      <section className="border-t border-line bg-card" aria-labelledby="faq-titulo">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <h2 id="faq-titulo" className="font-display text-3xl text-ink">
            Perguntas frequentes
          </h2>
          <div className="mt-6 divide-y divide-line">
            {homeFaq.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none">
                  <span className="flex items-start justify-between gap-4">
                    {item.question}
                    <span aria-hidden className="text-forest-mid group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-ink-soft">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12" aria-labelledby="artigos-titulo">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="artigos-titulo" className="font-display text-3xl text-ink">
            Para entender a CBS
          </h2>
          <Link href="/artigos" className="text-sm font-semibold text-forest underline-offset-2 hover:underline">
            Ver todos os artigos
          </Link>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/artigos/${article.slug}`}
                className="block h-full rounded-2xl border border-line bg-card p-5 hover:border-forest"
              >
                <h3 className="font-display text-2xl text-ink">{article.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{article.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <LeadCaptureSlot />
    </>
  );
}
