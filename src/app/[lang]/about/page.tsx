import { Metadata } from "next";
import { AboutPage } from "@/components/about/AboutPage";
import { Locale } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = (await import("@/lib/i18n")).getTranslation(locale);

  return {
    title: t.about.title,
    description: t.about.subtitle,
  };
}

export default async function AboutPageWrapper({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = (await import("@/lib/i18n")).getTranslation(locale);

  return (
    <>
      <AboutPage locale={locale} />
      {/* Subpage Links */}
      <section className="py-12 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            {locale === "ar" ? "استكشف المزيد" : "Explore More"}
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <a
              href={`/${locale}/about/chairman`}
              className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <div className="text-4xl mb-3">👤</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {locale === "ar" ? "كلمة رئيس مجلس الإدارة" : "Chairman's Message"}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {locale === "ar"
                  ? "تعرف على رؤية ورسالة رئيس مجلس الإدارة"
                  : "Read the Chairman's vision and message"}
              </p>
            </a>
            <a
              href={`/${locale}/about/advantages`}
              className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <div className="text-4xl mb-3">🏆</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {locale === "ar" ? "مميزات منتجاتنا" : "Our Advantages"}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {locale === "ar"
                  ? "لماذا تختار مواسير الفجر U.P.V.C و H.D.P.E"
                  : "Why choose Al Fagr U.P.V.C and H.D.P.E pipes"}
              </p>
            </a>
            <a
              href={`/${locale}/about/applications`}
              className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center"
            >
              <div className="text-4xl mb-3">📋</div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {locale === "ar" ? "التطبيقات" : "Applications"}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {locale === "ar"
                  ? "قطاعات وتطبيقات مواسير الفجر المختلفة"
                  : "Sectors and applications of Al Fagr pipes"}
              </p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}