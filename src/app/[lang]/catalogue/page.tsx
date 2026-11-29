import { Metadata } from "next";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";
import { companyInfo } from "@/data/company";
import { products } from "@/data/products";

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
    title: isAr ? "كتالوج الشركة | شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة" : "Company Catalogue | Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies",
    description: isAr ? "تحميل كتالوج شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة" : "Download Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies company catalogue",
  };
}

export default async function CataloguePage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const direction = getDirection(locale);
  const isAr = locale === "ar";
  const t = (await import("@/lib/i18n")).getTranslation(locale);

  const pdfUrl = "/catalogue.pdf";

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
            <span className="text-gray-900 dark:text-white font-medium">
              {isAr ? "كتالوج الشركة" : "Company Catalogue"}
            </span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {isAr ? "كتالوج الشركة" : "Company Catalogue"}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
            {isAr
              ? "تصفح وتحميل كتالوج شركة الفجر الكامل لجميع المنتجات والمواصفات"
              : "Browse and download the complete Al Fagr company catalogue with all products and specifications"}
          </p>
        </div>
      </section>

      {/* Catalogue Viewer */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* PDF Viewer */}
          <div className="mb-8">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800">
              <iframe
                src={`${pdfUrl}#toolbar=1&navpanes=0&scrollbar=1`}
                className="w-full h-full"
                title={isAr ? "كتالوج شركة الفجر" : "Al Fagr Company Catalogue"}
                allowFullScreen
              ></iframe>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href={pdfUrl}
              download
              className="inline-flex items-center justify-center px-6 py-3 text-lg font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
            >
              <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {isAr ? "تحميل الكتالوج (PDF)" : "Download Catalogue (PDF)"}
            </a>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 text-lg font-medium text-blue-700 border-2 border-blue-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
            >
              <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              {isAr ? "فتح في نافذة جديدة" : "Open in New Tab"}
            </a>
          </div>

          {/* Product Categories Quick Links */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
              {isAr ? "أقسام الكتالوج" : "Catalogue Sections"}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((product, index) => (
                <a
                  key={product.slug}
                  href={`/${locale}/products/${product.slug}`}
                  className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group"
                >
                  <div className="text-3xl mb-2">{['💧', '💧', '🏭', '🏭', '🏭', '📡'][index] || '📦'}</div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
                    {isAr ? product.nameAr : product.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {isAr ? product.categoryAr : product.category}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 dark:bg-blue-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {isAr ? "تحتاج مساعدة في اختيار المنتج المناسب؟" : "Need Help Choosing the Right Product?"}
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            {isAr
              ? "فريقنا الفني متاح لتقديم الاستشارة المجانية ومساعدتك في اختيار المواصفات المناسبة لمشروعك"
              : "Our technical team is available for free consultation to help you choose the right specifications for your project"}
          </p>
          <a
            href={`/${locale}/contact`}
            className="inline-flex items-center px-6 py-3 text-lg font-medium text-blue-700 bg-white rounded-lg hover:bg-blue-50 transition-colors"
          >
            {isAr ? "طلب استشارة مجانية" : "Request Free Consultation"}
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}