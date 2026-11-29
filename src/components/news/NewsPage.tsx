"use client";

import { useState } from "react";
import { Calendar, Tag, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";
import { news } from "@/data/news";
import Link from "next/link";
import { formatDate } from "@/lib/utils";

interface NewsPageProps {
  locale: Locale;
}

export function NewsPage({ locale }: NewsPageProps) {
  const isAr = locale === "ar";
  const direction = getDirection(locale);
  const t = getTranslation(locale);

  const categories = ["all", ...new Set(news.map((n) => n.category))];
  const newsPerPage = 6;
  const totalPages = Math.ceil(news.length / newsPerPage);
  const [currentPage, setCurrentPage] = useState(1);

  const paginatedNews = news.slice(
    (currentPage - 1) * newsPerPage,
    currentPage * newsPerPage
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir={direction}>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6 dark:bg-blue-900/30 dark:text-blue-300">
            {news.length} {isAr ? "مقال وتحديث" : "Articles & Updates"}
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            {t.news.title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t.news.subtitle}
          </p>
        </div>
      </section>

      {/* News Section */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="News categories">
            {categories.map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-full text-sm font-medium bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-blue-50 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 transition-colors"
              >
                {cat === "all" ? (isAr ? "الكل" : "All") : isAr ? news.find(n => n.category === cat)?.categoryAr || cat : cat}
              </button>
            ))}
          </div>

          {/* News Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedNews.map((article) => (
              <NewsCard key={article.id} article={article} locale={locale} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                aria-label={isAr ? "السابق" : "Previous"}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  aria-label={`Page ${page}`}
                  aria-current={currentPage === page ? "page" : undefined}
                >
                  {page}
                </Button>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                aria-label={isAr ? "التالي" : "Next"}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}

          {/* Newsletter Signup */}
          <div className="mt-16 p-8 rounded-2xl bg-blue-700 dark:bg-blue-800 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">
              {isAr ? "ابقَ على اطلاع" : "Stay Updated"}
            </h3>
            <p className="text-blue-100 mb-6 max-w-md mx-auto">
              {isAr
                ? "اشترك في نشرتنا البريدية لتصلك أحدث الأخبار والمشاريع مباشرة إلى بريدك الإلكتروني"
                : "Subscribe to our newsletter to receive the latest news and projects directly to your inbox"}
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" action={`/${locale}/contact`} method="POST">
              <input
                type="email"
                name="email"
                placeholder={isAr ? "أدخل بريدك الإلكتروني" : "Enter your email"}
                className="flex-1 px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <Button type="submit" size="lg" variant="secondary" className="whitespace-nowrap">
                {isAr ? "اشترك" : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

function NewsCard({ article, locale }: { article: any; locale: Locale }) {
  const isAr = locale === "ar";
  const t = getTranslation(locale);

  return (
    <Card className="h-full overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
      <div className="aspect-video bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800">
          <svg className="h-16 w-16 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
          </svg>
        </div>
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
            {isAr ? article.categoryAr : article.category}
          </span>
        </div>
      </div>
      <CardContent className="p-6 flex flex-col">
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(article.date, locale)}
          </span>
        </div>
        <Link href={`/${locale}/news/${article.slug}`}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-700 dark:group-hover:text-blue-300 transition-colors">
            {isAr ? article.titleAr : article.title}
          </h3>
        </Link>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
          {isAr ? article.excerptAr : article.excerpt}
        </p>
        <Link
          href={`/${locale}/news/${article.slug}`}
          className="inline-flex items-center text-sm font-medium text-blue-700 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-200 transition-colors"
        >
          {t.news.readMore}
          <ArrowRight className="h-4 w-4 ml-1" />
        </Link>
      </CardContent>
    </Card>
  );
}