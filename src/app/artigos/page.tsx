import type { Metadata } from "next";
import Link from "next/link";

import { formatLongDate } from "@/components/article-body";
import { PageHeader } from "@/components/page-header";
import { articles } from "@/lib/articles";

const title = "Artigos sobre a CBS";
const description =
  "Guias curtos sobre a Contribuição sobre Bens e Serviços: alíquota, cronograma de 2026 a 2033, PIS/Cofins, Simples Nacional e reduções da LC 214/2025.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/artigos" },
  openGraph: { title, description, url: "/artigos", locale: "pt_BR", type: "website" },
};

export default function ArticlesPage() {
  return (
    <div className="pb-16">
      <PageHeader
        eyebrow="Guias"
        title="Artigos sobre a CBS"
        lede="Textos para quem pesquisa a reforma. Cada número relevante aponta a lei, o Ministério da Fazenda ou o cálculo do TCU. A alíquota cheia continua estimada."
      />
      <ul className="mx-auto mt-8 grid max-w-3xl gap-4 px-4">
        {articles.map((article) => (
          <li key={article.slug}>
            <article className="rounded-2xl border border-line bg-card p-5">
              <p className="text-xs font-semibold tracking-wide text-ink-soft uppercase">
                Atualizado em {formatLongDate(article.updatedAt)}
              </p>
              <h2 className="mt-2 font-display text-3xl">
                <Link href={`/artigos/${article.slug}`} className="hover:text-forest-mid">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{article.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
