import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInsights, getInsightBySlug, getRelatedInsights } from "@/lib/api/insights.api";
import { InsightDetailClient } from "@/components/insights/InsightDetailClient";

export async function generateStaticParams() {
  const insights = await getInsights();
  return insights.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await getInsightBySlug(params.slug);
  if (!article) {
    return {
      title: "Article Not Found | AlphaFlask Insights",
    };
  }

  const url = `https://alphaflask.com/insights/${article.slug}`;

  return {
    title: `${article.title} | AlphaFlask Insights`,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | AlphaFlask Insights`,
      description: article.excerpt,
      url,
      siteName: "AlphaFlask",
      locale: "en_US",
      type: "article",
      publishedTime: article.date,
      authors: [article.author.name],
      images: article.image ? [{ url: article.image }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} | AlphaFlask Insights`,
      description: article.excerpt,
      images: article.image ? [article.image] : [],
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const article = await getInsightBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = await getRelatedInsights(article.slug, 3);

  return <InsightDetailClient article={article} relatedArticles={relatedArticles} />;
}
