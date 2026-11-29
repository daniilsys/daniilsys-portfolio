import type { ComponentType } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocaleTitle } from "@/lib/i18n";
import { caseStudies, getCaseStudy } from "@/lib/projects";
import { getProjectStats, type ProjectStats } from "@/lib/stats";
import { SITE_NAME, SITE_URL, pageTitle } from "@/lib/site";
import Epiplan from "@/components/case-studies/Epiplan";
import Diself from "@/components/case-studies/Diself";
import Cleanapp from "@/components/case-studies/Cleanapp";
import Kerak from "@/components/case-studies/Kerak";
import Homelab from "@/components/case-studies/Homelab";

const PAGES: Record<string, ComponentType<{ stats: ProjectStats | null }>> = {
  epiplan: Epiplan,
  diself: Diself,
  homelab: Homelab,
  cleanapp: Cleanapp,
  kerak: Kerak,
};

// Live stats are refreshed at most once an hour (ISR).
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.filter((p) => PAGES[p.slug]).map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};

  const { title, description } = project.caseStudy;
  const path = `/projects/${slug}`;
  return {
    title: title.en,
    description: description.en,
    alternates: { canonical: path },
    openGraph: {
      title: pageTitle(title.en),
      description: description.en,
      url: `${SITE_URL}${path}`,
      siteName: SITE_NAME,
      locale: "en_US",
      alternateLocale: ["fr_FR"],
      type: "article",
      modifiedTime: project.caseStudy.updated,
      authors: [SITE_URL],
      tags: project.stack,
    },
    twitter: {
      card: "summary",
      title: pageTitle(title.en),
      description: description.en,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  const Page = PAGES[slug];
  if (!project || !Page) notFound();

  const stats = await getProjectStats(project);
  const { title } = project.caseStudy;

  return (
    <>
      <LocaleTitle titles={{ en: pageTitle(title.en), fr: pageTitle(title.fr) }} />
      <Page stats={stats} />
    </>
  );
}
