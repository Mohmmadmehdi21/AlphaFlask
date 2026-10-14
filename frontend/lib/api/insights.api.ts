import { INSIGHTS_DATA, Insight } from "@/data/insights";

/**
 * Returns all published insights (filtering out drafts if present).
 */
export async function getInsights(): Promise<Insight[]> {
  return INSIGHTS_DATA.filter((insight) => !insight.draft);
}

/**
 * Returns a single insight by its slug.
 */
export async function getInsightBySlug(slug: string): Promise<Insight | undefined> {
  const allInsights = await getInsights();
  return allInsights.find((insight) => insight.slug === slug);
}

/**
 * Returns related insights for a given article slug.
 * Prioritizes explicitly referenced relatedSlugs, then same category, then fallback.
 * Excludes the current article.
 */
export async function getRelatedInsights(
  currentSlug: string,
  limit: number = 3
): Promise<Insight[]> {
  const allInsights = await getInsights();
  const current = allInsights.find((i) => i.slug === currentSlug);

  if (!current) return [];

  // Exclude current
  const candidates = allInsights.filter((i) => i.slug !== currentSlug);

  // 1. Explicitly defined related slugs
  if (current.relatedSlugs && current.relatedSlugs.length > 0) {
    const explicit = candidates.filter((i) => current.relatedSlugs?.includes(i.slug));
    if (explicit.length >= limit) return explicit.slice(0, limit);
  }

  // 2. Same category matches
  const sameCategory = candidates.filter((i) => i.category === current.category);
  const otherCategory = candidates.filter((i) => i.category !== current.category);

  const combined = [...sameCategory, ...otherCategory];
  return combined.slice(0, limit);
}
