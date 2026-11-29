import { Metadata } from "next";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";
import { companyInfo } from "@/data/company";

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "ar" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = (await import("@/lib/i18n")).getTranslation(locale);
  const isAr = locale === "ar";

  return {
    title: isAr ? "كلمة رئيس مجلس الإدارة | شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة" : "Chairman's Message | Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies",
    description: isAr ? "كلمة رئيس مجلس إدارة شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة" : "Chairman's message from Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies",
  };
}

export default async function ChairmanPage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const direction = getDirection(locale);
  const isAr = locale === "ar";
  const t = getTranslation(locale);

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
              {isAr ? "كلمة رئيس مجلس الإدارة" : "Chairman's Message"}
            </span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {isAr ? "كلمة رئيس مجلس الإدارة" : "Chairman's Message"}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-gray dark:prose-invert max-w-none">
            {isAr ? (
              <>
                <p className="lead text-lg text-gray-600 dark:text-gray-300 mb-8">
                  أهلاً بكم في شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة.
                </p>
                <p className="mb-6">
                  منذ تأسيس الشركة في عام 1995، وضعنا نصب أعيننا هدفاً واضحاً: أن نكون الشركة الرائدة في صناعة المواسير البلاستيك ومستلزمات الزراعة في مصر والشرق الأوسط. لم يكن هذا الهدف مجرد شعار نرفعه، بل كان بوصلة توجه كل قراراتنا واستثماراتنا على مدار أكثر من ربع قرن.
                </p>
                <p className="mb-6">
                  بدأنا رحلتنا برؤية طموحة وفريق صغير مؤمن بقدراته، واليوم نفتخر بأننا أصبحنا أحد أكبر مصنعي مواسير U.P.V.C و H.D.P.E في المنطقة، بطاقة إنتاجية تصل إلى 50,000 طن سنوياً، ومنتجاتنا تخدم مشاريع حيوية في مصر وأكثر من 15 دولة حول العالم.
                </p>
                <p className="mb-6">
                  سر نجاحنا ليس في الأرقام فقط، بل في التزامنا الثابت بثلاثة مبادئ أساسية:
                </p>
                <ul className="list-disc list-inside mb-6 space-y-3">
                  <li><strong>الجودة أولاً:</strong> كل مواسير تخرج من مصنعنا تخضع لأكثر من 15 اختبار جودة مختلف، وحصلنا على شهادات أيزو 9001، 14001، 45001، وشهادات دولية من DIN، BSI، ASTM، WRAS، SASO.</li>
                  <li><strong>الابتكار المستمر:</strong> نستثمر باستمرار في أحدث تقنيات البثق والخلط، ونطور منتجات جديدة تلبي احتياجات السوق المتغيرة.</li>
                  <li><strong>الشراكة مع العملاء:</strong> نعتبر كل عميل شريكاً في النجاح، وفريقنا الفني متاح دائماً للاستشارات والدعم التقني.</li>
                </ul>
                <p className="mb-6">
                  نظرتنا للمستقبل تركز على الاستدامة والتوسع الذكي. برنامج "الأنابيب الخضراء" الذي أطلقناه يهدف لتقليل البصمة الكربونية بنسبة 30% بحلول 2030، ونحن نوسع طاقتنا الإنتاجية لتلبية الطلب المتزايد في السوق المصري والأسواق التصديرية.
                </p>
                <p className="mb-6">
                  باسمي وباسم كل فريق العمل في شركة الفجر، أشكركم على ثقتكم بنا، ونعدكم بمواصلة رحلة التميز والابتكار لخدمة وطننا وعملائنا الكرام.
                </p>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-8">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {isAr ? "المهندس/ رئيس مجلس الإدارة" : "Eng. Chairman of the Board"}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة
                  </p>
                </div>
              </>
            ) : (
              <>
                <p className="lead text-lg text-gray-600 dark:text-gray-300 mb-8">
                  Welcome to Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies.
                </p>
                <p className="mb-6">
                  Since our establishment in 1995, we set a clear goal: to become the leading manufacturer of plastic pipes and agricultural supplies in Egypt and the Middle East. This wasn't just a slogan—it has been the compass guiding every decision and investment for over a quarter century.
                </p>
                <p className="mb-6">
                  We started with an ambitious vision and a small dedicated team. Today, we are proud to be one of the largest manufacturers of U.P.V.C and H.D.P.E pipes in the region, with an annual production capacity of 50,000 tons. Our products serve vital projects across Egypt and in more than 15 countries worldwide.
                </p>
                <p className="mb-6">
                  Our success is built on three core principles:
                </p>
                <ul className="list-disc list-inside mb-6 space-y-3">
                  <li><strong>Quality First:</strong> Every pipe leaving our factory undergoes 15+ quality tests. We hold ISO 9001, 14001, 45001 certifications, plus international certifications from DIN, BSI, ASTM, WRAS, and SASO.</li>
                  <li><strong>Continuous Innovation:</strong> We continuously invest in latest extrusion and compounding technologies, developing new products for evolving market needs.</li>
                  <li><strong>Customer Partnership:</strong> We treat every client as a success partner. Our technical team is always available for consultation and technical support.</li>
                </ul>
                <p className="mb-6">
                  Our future vision focuses on sustainability and smart expansion. Our "Green Pipes Program" targets a 30% carbon footprint reduction by 2030, and we are expanding production capacity to meet growing demand in Egypt and export markets.
                </p>
                <p className="mb-6">
                  On behalf of myself and the entire Al Fagr team, thank you for your trust. We commit to continuing our journey of excellence and innovation to serve our nation and valued clients.
                </p>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-8">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Eng. Chairman of the Board
                  </p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}