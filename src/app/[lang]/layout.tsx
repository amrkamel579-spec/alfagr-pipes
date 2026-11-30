import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { locales, defaultLocale, isValidLocale, getDirection, Locale } from "@/lib/i18n";
import { companyInfo } from "@/data/company";

interface Props {
  params: Promise<{ lang: string }>;
  children: React.ReactNode;
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({ params, children }: Props) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const locale = lang as Locale;
  const direction = getDirection(locale);
  const t = (await import("@/lib/i18n")).getTranslation(locale);

  const metadata: Metadata = {
    title: {
      default: locale === "en" ? "Al Fagr Pipes - Excellence in UPVC Piping Solutions" : "شركة الفجر للأنابيب - تميز في حلول أنابيب UPVC",
      template: locale === "en" ? "%s | Al Fagr Pipes" : "%s | شركة الفجر للأنابيب",
    },
    description: locale === "en"
      ? "Leading Egyptian manufacturer of high-quality UPVC pipes for water supply, irrigation, drainage, and sewerage applications. ISO 9001, 14001, 45001 certified."
      : "شركة مصرية رائدة في تصنيع أنابيب UPVC عالية الجودة لإمدادات المياه، الري، الصرف، والصرف الصحي. حاصلة على شهادات أيزو 9001، 14001، 45001.",
    keywords: locale === "en"
      ? "UPVC pipes, water supply pipes, irrigation pipes, drainage pipes, sewerage pipes, Egyptian manufacturer, ISO certified"
      : "أنابيب UPVC، أنابيب إمداد المياه، أنابيب الري، أنابيب الصرف، أنابيب الصرف الصحي، مصنع مصري، معتمد أيزو",
    authors: [{ name: "Al Fagr Pipes" }],
    creator: "Al Fagr Pipes",
    publisher: "Al Fagr Pipes",
    robots: "index, follow",
    openGraph: {
      type: "website",
      locale: locale === "en" ? "en_US" : "ar_EG",
      url: `https://www.AlfagrPipes.com/${locale}`,
      siteName: locale === "en" ? "Al Fagr Pipes" : "شركة الفجر للأنابيب",
      title: locale === "en" ? "Al Fagr Pipes - Excellence in UPVC Piping Solutions" : "شركة الفجر للأنابيب - تميز في حلول أنابيب UPVC",
      description: locale === "en"
        ? "Leading Egyptian manufacturer of high-quality UPVC pipes for water supply, irrigation, drainage, and sewerage applications."
        : "شركة مصرية رائدة في تصنيع أنابيب UPVC عالية الجودة لإمدادات المياه، الري، الصرف، والصرف الصحي.",
      images: [
        {
          url: "/images/og-image.jpg",
          width: 1200,
          height: 630,
          alt: locale === "en" ? "Al Fagr Pipes" : "شركة الفجر للأنابيب",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: locale === "en" ? "Al Fagr Pipes" : "شركة الفجر للأنابيب",
      description: locale === "en"
        ? "Leading Egyptian manufacturer of high-quality UPVC pipes."
        : "شركة مصرية رائدة في تصنيع أنابيب UPVC عالية الجودة.",
      images: ["/images/og-image.jpg"],
    },
    alternates: {
      languages: {
        en: "https://www.AlfagrPipes.com/en",
        ar: "https://www.AlfagrPipes.com/ar",
      },
    },
  };

  return (
    <html lang={locale} dir={direction} className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Cairo:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Hreflang tags */}
        <link rel="alternate" hrefLang="en" href={`https://www.AlfagrPipes.com/en`} />
        <link rel="alternate" hrefLang="ar" href={`https://www.AlfagrPipes.com/ar`} />
        <link rel="alternate" hrefLang="x-default" href={`https://www.AlfagrPipes.com/en`} />
        {/* Schema.org Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: locale === "en" ? "Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies" : "شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة",
              url: "https://www.AlfagrPipes.com",
              logo: "https://www.AlfagrPipes.com/images/logo.svg",
              sameAs: [
                "https://www.facebook.com/AlFagrPipes",
                "https://www.youtube.com/@AlFagrPipes",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+20-15-387620",
                contactType: "customer service",
                availableLanguage: ["en", "ar"],
                areaServed: "EG",
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Almasria Center 3, Gate H, 10th of Ramadan City",
                addressLocality: "10th of Ramadan City",
                addressCountry: "EG",
              },
            }),
          }}
        />
      </head>
      <body className={`${direction === "rtl" ? "font-cairo" : "font-inter"} antialiased min-h-screen flex flex-col`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-blue-700 text-white rounded-lg"
        >
          {locale === "en" ? "Skip to main content" : "الانتقال للمحتوى الرئيسي"}
        </a>
        <Header locale={locale} />
        <main id="main-content" className="flex-1 pt-16">
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}