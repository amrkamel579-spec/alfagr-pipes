import { Metadata } from "next";
import { ProjectsPage } from "@/components/projects/ProjectsPage";
import { Locale } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ category?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = (await import("@/lib/i18n")).getTranslation(locale);

  return {
    title: t.projects.title,
    description: t.projects.subtitle,
  };
}

export default async function ProjectsPageWrapper({ params, searchParams }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  return <ProjectsPage locale={locale} />;
}