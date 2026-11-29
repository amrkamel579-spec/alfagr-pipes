import { Metadata } from "next";
import { Suspense } from "react";
import { ContactPageClient } from "@/components/contact/ContactPageClient";
import { Locale } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ product?: string }>;
}

export async function generateStaticParams() {
  return [
    { lang: "en" },
    { lang: "ar" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = (await import("@/lib/i18n")).getTranslation(locale);

  return {
    title: t.contact.title,
    description: t.contact.subtitle,
  };
}

function ContactPageSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
      <div className="text-center p-8">
        <div className="animate-pulse space-y-4 max-w-md mx-auto">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mx-auto" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mx-auto" />
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mx-auto" />
        </div>
      </div>
    </div>
  );
}

// Wrap the client component in a separate component to handle Suspense properly
function ContactPageContent({ locale, preselectedProduct }: { locale: Locale; preselectedProduct?: string }) {
  return <ContactPageClient locale={locale} preselectedProduct={preselectedProduct} />;
}

export default async function ContactPageWrapper({ params, searchParams }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  // Use a default value instead of awaiting searchParams to keep page static
  const product = "water-supply-irrigation-pipes-din-8061-8062";

  return (
    <Suspense fallback={<ContactPageSkeleton />}>
      <ContactPageContent locale={locale} preselectedProduct={product} />
    </Suspense>
  );
}