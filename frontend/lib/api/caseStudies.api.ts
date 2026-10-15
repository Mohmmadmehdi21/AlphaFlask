import { CASE_STUDIES_DATA, CaseStudy } from "@/data/caseStudies";
import { fetchApi, isMockMode } from "./client";

export async function getCaseStudies(): Promise<CaseStudy[]> {
  if (isMockMode()) {
    return Promise.resolve(CASE_STUDIES_DATA);
  }
  return fetchApi<CaseStudy[]>("/api/v1/case-studies");
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | undefined> {
  if (isMockMode()) {
    if (slug === "collage-app") {
      return Promise.resolve(CASE_STUDIES_DATA.find((cs) => cs.slug === "sliss"));
    }
    return Promise.resolve(CASE_STUDIES_DATA.find((cs) => cs.slug === slug));
  }
  return fetchApi<CaseStudy>(`/api/v1/case-studies/${slug}`);
}
