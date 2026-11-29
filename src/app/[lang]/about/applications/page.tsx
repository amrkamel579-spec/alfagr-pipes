import { Metadata } from "next";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const isAr = locale === "ar";

  return {
    title: isAr ? "تطبيقات منتجاتنا | شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة" : "Applications | Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies",
    description: isAr ? "تطبيقات مواسير U.P.V.C و H.D.P.E في مختلف القطاعات" : "Applications of U.P.V.C and H.D.P.E pipes across various sectors",
  };
}

export default async function ApplicationsPage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const direction = getDirection(locale);
  const isAr = locale === "ar";
  const t = getTranslation(locale);

  const applications = [
    {
      icon: "💧",
      title: isAr ? "مياه الشرب" : "Potable Water Supply",
      desc: isAr
        ? "شبكات توزيع مياه الشرب النظيفة للمناطق السكنية والتجارية والصناعية"
        : "Clean drinking water distribution networks for residential, commercial, and industrial areas"
    },
    {
      icon: "🌾",
      title: isAr ? "الري الزراعي" : "Agricultural Irrigation",
      desc: isAr
        ? "أنظمة الري الحديثة (تنقيط، رش، محور مركزي) والري التقليدي"
        : "Modern irrigation systems (drip, sprinkler, center pivot) and traditional irrigation"
    },
    {
      icon: "🏭",
      title: isAr ? "الصرف الصناعي" : "Industrial Drainage",
      desc: isAr
        ? "التعامل مع النفايات الصناعية والسوائل الكيميائية والمياه المعالجة"
        : "Handling industrial waste, chemical fluids, and treated wastewater"
    },
    {
      icon: "🏙️",
      title: isAr ? "الصرف الصحي البلدي" : "Municipal Sewerage",
      desc: isAr
        ? "شبكات الصرف الصحي للمدن والمجتمعات السكنية والمجمعات الصناعية"
        : "Sewerage networks for cities, residential communities, and industrial complexes"
    },
    {
      icon: "📡",
      title: isAr ? "حماية الكابلات" : "Cable Protection",
      desc: isAr
        ? "قنوات للألياف البصرية، كابلات الاتصالات، وكابلات الكهرباء"
        : "Ducts for fiber optic, telecom cables, and electrical power cables"
    },
    {
      icon: "🌧️",
      title: isAr ? "تصريف مياه الأمطار" : "Storm Water Drainage",
      desc: isAr
        ? "أنظمة تجميع وتصريف مياه الأمطار والسيول في المدن والطرق"
        : "Rainwater and flood collection/drainage systems for cities and highways"
    },
    {
      icon: "🏊",
      title: isAr ? "المسابح والنوافير" : "Pools & Fountains",
      desc: isAr
        ? "أنظمة تدوير وتنقية مياه المسابح والنوافير الصناعية"
        : "Circulation and filtration systems for swimming pools and industrial fountains"
    },
    {
      icon: "🌡️",
      title: isAr ? "التدفئة والتبريد" : "Heating & Cooling Systems",
      desc: isAr
        ? "أنظمة التدفئة الأرضية، التبريد المركزي، ونقل السوائل الحرارية"
        : "Underfloor heating, central cooling, and thermal fluid transfer systems"
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir={direction}>
      {/* Page Header */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4" aria-label="Breadcrumb">
            <a href={`/${locale}`} className="hover:text-blue-600 dark:hover:text-blue-400">
              {isAr ? "الرئيسية" : "Home"}
            </a>
            <span>/</span>
            <a href={`/${locale}/about`} className="hover:text-blue-600 dark:hover:text-blue-400">
              {isAr ? "من نحن" : "About Us"}
            </a>
            <span>/</span>
            <span className="text-gray-900 dark:text-white font-medium">
              {isAr ? "التطبيقات" : "Applications"}
            </span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {isAr ? "تطبيقات منتجاتنا" : "Product Applications"}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
            {isAr
              ? "مواسير الفجر U.P.V.C و H.D.P.E تخدم مجموعة واسعة من التطبيقات في مختلف القطاعات"
              : "Al Fagr U.P.V.C and H.D.P.E pipes serve a wide range of applications across various sectors"}
          </p>
        </div>
      </section>

      {/* Applications Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {applications.map((app, index) => (
              <div key={index} className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="text-4xl mb-4">{app.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {app.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {app.desc}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <a
              href={`/${locale}/contact`}
              className="inline-flex items-center px-6 py-3 text-lg font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
            >
              {isAr ? "استشارة تقنية لمشروعك" : "Technical Consultation for Your Project"}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}