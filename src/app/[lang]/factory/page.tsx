import { Metadata } from "next";
import { FactoryPage } from "@/components/factory/FactoryPage";
import { Locale } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = (await import("@/lib/i18n")).getTranslation(locale);

  return {
    title: t.factory.title,
    description: t.factory.subtitle,
  };
}

export default async function FactoryPageWrapper({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  return <FactoryPage locale={locale} />;
}