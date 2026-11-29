import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Trophy, Shield, Factory, Globe, Leaf } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { products, categories } from "@/data/products";
import { projects } from "@/data/projects";
import { certificates } from "@/data/certificates";
import { companyInfo } from "@/data/company";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";

// Pre-compute years of experience at build time
const YEARS_OF_EXPERIENCE = new Date().getFullYear() - companyInfo.founded;

interface Props {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const locale = lang as Locale;
  const t = getTranslation(locale);

  return {
    title: t.hero.title,
    description: t.hero.subtitle,
    openGraph: {
      title: t.hero.title,
      description: t.hero.subtitle,
      images: ["/images/og-image.jpg"],
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  const locale = lang as Locale;
  const direction = getDirection(locale);
  const t = getTranslation(locale);
  const isRtl = direction === "rtl";

  const featuredProducts = products.slice(0, 3);
  const featuredProjects = projects.slice(0, 3);
  const certCount = certificates.length;

  return (
    <div className="flex flex-col min-h-screen" dir={direction}>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6 dark:bg-blue-900/30 dark:text-blue-300">
                {locale === "en" ? "ISO 9001, 14001, 45001 Certified" : "معتمد أيزو 9001، 14001، 45001"}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
                {t.hero.title}
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {t.hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button size="lg" className="w-full sm:w-auto gap-2" href={`/${locale}/contact`}>
                  {t.hero.cta}
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto" href={`/${locale}/products`}>
                  {t.hero.ctaSecondary}
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/hero/factory-hero.jpg"
                  alt={locale === "en" ? "Al Fagr Pipes Manufacturing Facility" : "مصنع الفجر للأنابيب"}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <StatCard
              value={companyInfo.capacity}
              valueAr={companyInfo.capacityAr}
              label={locale === "en" ? "Annual Capacity" : "الطاقة الإنتاجية السنوية"}
              icon={Factory}
              locale={locale}
            />
            <StatCard
              value={companyInfo.employees.toLocaleString()}
              label={locale === "en" ? "Employees" : "الموظفون"}
              icon={Shield}
              locale={locale}
            />
            <StatCard
              value={YEARS_OF_EXPERIENCE.toString()}
              label={locale === "en" ? "Years of Experience" : "سنوات الخبرة"}
              icon={Trophy}
              locale={locale}
            />
            <StatCard
              value={`${certCount}+`}
              label={locale === "en" ? "Certifications" : "الشهادات"}
              icon={Leaf}
              locale={locale}
            />
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t.products.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t.products.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/${locale}/products?category=${category.slug}`}
                className="group block p-8 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-blue-500 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {category.slug === "water-supply" && (
                    <svg className="h-8 w-8 text-blue-700 dark:text-blue-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  )}
                  {category.slug === "drainage" && (
                    <svg className="h-8 w-8 text-blue-700 dark:text-blue-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  )}
                  {category.slug === "telecom" && (
                    <svg className="h-8 w-8 text-blue-700 dark:text-blue-300 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  )}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {locale === "ar" ? category.nameAr : category.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {locale === "en" ? "View products" : "عرض المنتجات"}
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" size="lg" href={`/${locale}/products`}>
                {t.products.viewAll}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {locale === "en" ? "Featured Products" : "منتجات مميزة"}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {locale === "en" ? "Our most popular UPVC pipe solutions" : "حلول أنابيب UPVC الأكثر شيوعاً"}
              </p>
            </div>
            <Button variant="outline" href={`/${locale}/products`}>
                {t.products.viewAll}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                {t.projects.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">{t.projects.subtitle}</p>
            </div>
            <Button variant="outline" href={`/${locale}/projects`}>
                {t.common.viewAll}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t.certificates.title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t.certificates.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {certificates.slice(0, 6).map((cert) => (
              <CertificateCard key={cert.id} certificate={cert} locale={locale} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" size="lg" href={`/${locale}/certificates`}>
              {t.common.viewAll}
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-700 dark:bg-blue-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {locale === "en" ? "Ready to Start Your Project?" : "مستعد لبدء مشروعك؟"}
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            {locale === "en"
              ? "Contact our expert team for technical consultation, quotes, and project support."
              : "تواصل مع فريق الخبراء للاستشارة التقنية، عروض الأسعار، ودعم المشاريع."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2" href={`/${locale}/contact`}>
                {t.hero.cta}
                <ArrowRight className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10" href={`/${locale}/products`}>
                {t.hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  value,
  valueAr,
  label,
  icon: Icon,
  locale,
}: {
  value: string;
  valueAr?: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  locale: Locale;
}) {
  const isAr = locale === "ar";
  return (
    <div className="p-6">
      <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-300">
        <Icon className="h-6 w-6" />
      </div>
      <p className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-1">
        {isAr && valueAr ? valueAr : value}
      </p>
      <p className="text-gray-600 dark:text-gray-400">{label}</p>
    </div>
  );
}

function ProductCard({ product, locale }: { product: any; locale: Locale }) {
  const isAr = locale === "ar";
  const t = getTranslation(locale);

  return (
    <Card className="h-full overflow-hidden transition-shadow hover:shadow-xl">
      <div className="aspect-video bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800">
          <Factory className="h-16 w-16 text-white/30" />
        </div>
      </div>
      <CardContent className="p-6">
        <span className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 mb-3">
          {isAr ? product.categoryAr : product.category}
        </span>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {isAr ? product.nameAr : product.name}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {isAr ? product.shortDescriptionAr : product.shortDescription}
        </p>
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/${locale}/products/${product.slug}`}>
              {t.products.viewDetails}
              <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
          {product.pdfUrl && (
            <a
              href={product.pdfUrl}
              className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium flex items-center gap-1"
              download
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {t.products.downloadSpecs}
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function ProjectCard({ project, locale }: { project: any; locale: Locale }) {
  const isAr = locale === "ar";
  const t = getTranslation(locale);

  return (
    <Card className="h-full overflow-hidden transition-shadow hover:shadow-xl">
      <div className="aspect-video bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-600 to-gray-800">
          <Globe className="h-16 w-16 text-white/30" />
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-white/90 text-gray-700 dark:bg-gray-900/90 dark:text-gray-300">
            {project.year}
          </span>
        </div>
      </div>
      <CardContent className="p-6">
        <span className="inline-block px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 mb-3">
          {isAr ? project.categoryAr : project.category}
        </span>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {isAr ? project.titleAr : project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
          {isAr ? project.descriptionAr : project.description}
        </p>
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 gap-2">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="truncate">{isAr ? project.locationAr : project.location}</span>
        </div>
        <Button variant="ghost" size="sm" className="mt-4 w-full" asChild>
          <Link href={`/${locale}/projects/${project.id}`}>
            {t.projects.viewProject}
            <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function CertificateCard({ certificate, locale }: { certificate: any; locale: Locale }) {
  const isAr = locale === "ar";

  return (
    <div className="group relative aspect-square rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:shadow-lg transition-shadow">
      <div className="w-full h-full flex items-center justify-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
        <Shield className="h-12 w-12 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
      </div>
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
        <p className="text-white text-sm font-medium text-center line-clamp-3">
          {isAr ? certificate.nameAr : certificate.name}
        </p>
      </div>
    </div>
  );
}