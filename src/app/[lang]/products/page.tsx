import { Metadata } from "next";
import { products, categories } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { CategoryFilter } from "@/components/products/CategoryFilter";
import { Locale, getTranslation } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: string }>;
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
  const t = getTranslation(locale);

  return {
    title: t.products.title,
    description: t.products.subtitle,
  };
}

export default async function ProductsPage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const direction = locale === "ar" ? "rtl" : "ltr";
  const t = getTranslation(locale);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir={direction}>
      {/* Page Header */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <nav className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4" aria-label="Breadcrumb">
                <a href={`/${locale}`} className="hover:text-blue-600 dark:hover:text-blue-400">
                  {t.nav.home}
                </a>
                <span>/</span>
                <span className="text-gray-900 dark:text-white font-medium">{t.products.title}</span>
              </nav>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {t.products.title}
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
                {t.products.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar - Category Filter */}
            <div className="lg:col-span-1">
              <CategoryFilter
                categories={categories}
                selectedCategory="all"
                locale={locale}
                products={products}
              />
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} locale={locale} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-700 dark:bg-blue-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {locale === "en" ? "Need Technical Specifications?" : "تحتاج مواصفات تقنية؟"}
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            {locale === "en"
              ? "Download detailed datasheets or contact our technical team for custom requirements."
              : "حمل داتا شيت مفصلة أو تواصل مع فريقنا الفني للمتطلبات المخصصة."}
          </p>
          <a
            href={`/${locale}/contact`}
            className="inline-flex items-center px-6 py-3 text-lg font-medium text-blue-700 bg-white rounded-lg hover:bg-blue-50 transition-colors"
          >
            {locale === "en" ? "Contact Technical Team" : "تواصل مع الفريق الفني"}
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}