import { Metadata } from "next";
import { CertificatesPage } from "@/components/certificates/CertificatesPage";
import { Locale } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = (await import("@/lib/i18n")).getTranslation(locale);

  return {
    title: t.certificates.title,
    description: t.certificates.subtitle,
  };
}

export default async function CertificatesPageWrapper({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  return <CertificatesPage locale={locale} />;
}