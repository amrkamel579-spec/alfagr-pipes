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
    title: isAr ? "مميزات منتجاتنا | شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة" : "Our Advantages | Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies",
    description: isAr ? "مميزات مواسير U.P.V.C و H.D.P.E من شركة الفجر" : "Advantages of U.P.V.C and H.D.P.E pipes from Al Fagr",
  };
}

export default async function AdvantagesPage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const direction = getDirection(locale);
  const isAr = locale === "ar";
  const t = getTranslation(locale);

  const advantages = [
    {
      icon: "🏆",
      title: isAr ? "جودة فائقة" : "Superior Quality",
      desc: isAr
        ? "مواسير U.P.V.C بأعلى قوة هيدروستاتيكية طويلة المدى بين جميع المواد البلاستيكية الحرارية، معتمدة من ISO 9001"
        : "U.P.V.C pipes with the highest long-term hydrostatic strength of any thermoplastic material, ISO 9001 certified"
    },
    {
      icon: "📜",
      title: isAr ? "معتمدة دولياً" : "Internationally Certified",
      desc: isAr
        ? "حاصلة على شهادات أيزو 9001، 14001، 45001، WRAS، SASO، DIN، BSI والمواصفات المصرية"
        : "ISO 9001, 14001, 45001, WRAS, SASO, DIN, BSI and Egyptian Standards certified"
    },
    {
      icon: "⏳",
      title: isAr ? "عمر افتراضي 50+ سنة" : "50+ Years Service Life",
      desc: isAr
        ? "مصممة لتدوم أكثر من 50 عاماً في ظروف التركيب والتشغيل المناسبة"
        : "Designed to last over 50 years under proper installation and operating conditions"
    },
    {
      icon: "🛡️",
      title: isAr ? "مقاومة للتآكل والكيميائيات" : "Corrosion & Chemical Resistant",
      desc: isAr
        ? "مقاومة ممتازة للتآكل، الأحماض، القلويات، ومعظم المواد الكيميائية"
        : "Excellent resistance to corrosion, acids, alkalis, and most chemicals"
    },
    {
      icon: "⚡",
      title: isAr ? "تركيب سهل وسريع" : "Easy & Fast Installation",
      desc: isAr
        ? "خفيفة الوزن مع وصلات حلقة مطاطية للتركيب السريع دون معدات ثقيلة"
        : "Lightweight with rubber ring joints for quick installation without heavy equipment"
    },
    {
      icon: "🌱",
      title: isAr ? "صديقة للبيئة" : "Environmentally Friendly",
      desc: isAr
        ? "قابلة لإعادة التدوير 100%، خالية من الرصاص، وبرنامج الأنابيب الخضراء للاستدامة"
        : "100% recyclable, lead-free, and Green Pipes sustainability program"
    },
    {
      icon: "💧",
      title: isAr ? "سطح داخلي أملس" : "Smooth Internal Surface",
      desc: isAr
        ? "معامل احتكاك منخفض يضمن تدفق ممتاز وتقليل فقد الضغط"
        : "Low friction coefficient ensures excellent flow and reduced pressure loss"
    },
    {
      icon: "🔥",
      title: isAr ? "مقاومة للحريق" : "Fire Resistant",
      desc: isAr
        ? "مادة ذاتية الإطفاء لا تنشر اللهب وتتوافق مع معايير السلامة"
        : "Self-extinguishing material that doesn't propagate flame and meets safety standards"
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir={direction}>
      {/* Page Header */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4" aria-label="Breadcrumb">
            <a href={`/${locale}`} className="hover:text-blue-600 dark:hover:text-blue-400">
              {t.nav.home}
            </a>
            <span>/</span>
            <a href={`/${locale}/about`} className="hover:text-blue-600 dark:hover:text-blue-400">
              {t.about.title}
            </a>
            <span>/</span>
            <span className="text-gray-900 dark:text-white font-medium">
              {isAr ? "مميزات منتجاتنا" : "Our Advantages"}
            </span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {isAr ? "مميزات منتجاتنا" : "Our Advantages"}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
            {isAr
              ? "لماذا تختار مواسير الفجر U.P.V.C و H.D.P.E لمشروعك القادم؟"
              : "Why choose Al Fagr U.P.V.C and H.D.P.E pipes for your next project?"}
          </p>
        </div>
      </section>

      {/* Advantages Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, index) => (
              <div key={index} className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="text-4xl mb-4">{adv.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {adv.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {adv.desc}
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
              {isAr ? "تواصل معنا للمزيد" : "Contact Us for More Info"}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}