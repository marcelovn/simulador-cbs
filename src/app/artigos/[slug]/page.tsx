import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleBody, formatLongDate } from "@/components/article-body";
import { AdSlot } from "@/components/future-slots";
import { JsonLd } from "@/components/json-ld";
import { articles, getArticle, sourcesFor } from "@/lib/articles";
import { SITE_URL } from "@/lib/tax-config";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Artigo não encontrado" };

  const url = `/artigos/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      url,
      type: "article",
      locale: "pt_BR",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const url = `${SITE_URL}/artigos/${article.slug}`;
  const sources = sourcesFor(article);
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      inLanguage: "pt-BR",
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      mainEntityOfPage: url,
      author: {
        "@type": "Organization",
        name: "Simulador CBS",
        url: SITE_URL,
      },
      publisher: {
        "@type": "Organization",
        name: "Simulador CBS",
        url: SITE_URL,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Artigos", item: `${SITE_URL}/artigos` },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: article.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <article className="pb-16">
      <JsonLd data={structuredData} />
      <header className="mx-auto max-w-3xl px-4 pt-10">
        <p className="text-sm text-ink-soft">
          <Link href="/artigos" className="font-semibold text-forest-mid hover:underline">
            Artigos
          </Link>
          <span aria-hidden> · </span>
          Atualizado em {formatLongDate(article.updatedAt)}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg leading-8 text-ink-soft">{article.description}</p>
      </header>
      <div className="mx-auto mt-8 max-w-3xl px-4">
        <ArticleBody blocks={article.blocks} />
        <AdSlot placement={`artigo-${article.slug}`} />
        {article.faq.length > 0 ? (
          <section className="mt-10" aria-labelledby="artigo-faq">
            <h2 id="artigo-faq" className="font-display text-3xl">
              Perguntas sobre este tema
            </h2>
            <div className="mt-4 divide-y divide-line border-y border-line">
              {article.faq.map((item) => (
                <details key={item.question} className="py-4">
                  <summary className="cursor-pointer font-semibold">{item.question}</summary>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}
        <section className="mt-10" aria-labelledby="fontes">
          <h2 id="fontes" className="font-display text-3xl">
            Fontes
          </h2>
          <ul className="mt-4 space-y-2 text-sm leading-6">
            {sources.map((source) => (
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
          <p className="mt-6 text-sm text-ink-soft">
            Quer ver o número na prática?{" "}
            <Link href="/" className="font-semibold text-forest underline-offset-2 hover:underline">
              Volte ao simulador
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
