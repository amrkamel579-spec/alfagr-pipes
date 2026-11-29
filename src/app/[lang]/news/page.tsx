import { Metadata } from "next";
import { NewsPage } from "@/components/news/NewsPage";
import { Locale } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = (await import("@/lib/i18n")).getTranslation(locale);

  return {
    title: t.news.title,
    description: t.news.subtitle,
  };
}

export default async function NewsPageWrapper({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  return <NewsPage locale={locale} />;
}