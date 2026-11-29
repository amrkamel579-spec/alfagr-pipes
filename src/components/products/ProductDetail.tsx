"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Download, FileText, CheckCircle, Share2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";
import { Product } from "@/types";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

interface ProductDetailProps {
  product: Product;
  locale: Locale;
}

export function ProductDetail({ product, locale }: ProductDetailProps) {
  const isAr = locale === "ar";
  const direction = getDirection(locale);
  const t = getTranslation(locale);

  const [activeTab, setActiveTab] = useState<"specifications" | "applications" | "standards">("specifications");

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir={direction}>
      {/* Breadcrumb */}
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 py-4" aria-label="Breadcrumb">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link href={`/${locale}`} className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
                {t.nav.home}
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li>
              <Link href={`/${locale}/products`} className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">
                {t.products.title}
              </Link>
            </li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 dark:text-white font-medium truncate max-w-xs">
              {isAr ? product.nameAr : product.name}
            </li>
          </ol>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-8 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Product Gallery */}
            <div className="lg:col-span-2 space-y-6">
              {/* Main Image */}
              <Card className="overflow-hidden">
                <div className="aspect-video bg-gray-100 dark:bg-gray-800 relative">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800">
                    <FileText className="h-24 w-24 text-white/30" />
                  </div>
                  {product.pdfUrl && (
                    <a
                      href={product.pdfUrl}
                      download
                      className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 dark:bg-gray-900/90 shadow-lg hover:shadow-xl transition-shadow"
                      aria-label={isAr ? "تحميل المواصفات" : "Download specifications"}
                    >
                      <Download className="h-5 w-5 text-blue-700 dark:text-blue-300" />
                    </a>
                  )}
                </div>
              </Card>

              {/* Product Info */}
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 mb-3">
                        {isAr ? product.categoryAr : product.category}
                      </span>
                      <CardTitle className="text-2xl sm:text-3xl">
                        {isAr ? product.nameAr : product.name}
                      </CardTitle>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Share2 className="h-4 w-4 mr-1" />
                        {isAr ? "مشاركة" : "Share"}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="prose prose-gray dark:prose-invert max-w-none">
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                      {isAr ? product.descriptionAr : product.description}
                    </p>
                  </div>

                  {/* Tabs */}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                    <div className="flex flex-wrap gap-2 mb-6" role="tablist">
                      {[
                        { id: "specifications", label: t.products.specifications, icon: FileText },
                        { id: "applications", label: t.products.applications, icon: CheckCircle },
                        { id: "standards", label: t.products.standards, icon: ExternalLink },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          role="tab"
                          aria-selected={activeTab === tab.id}
                          onClick={() => setActiveTab(tab.id as any)}
                          className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                            activeTab === tab.id
                              ? "bg-blue-700 text-white"
                              : "text-gray-600 hover:text-blue-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-blue-300 dark:hover:bg-gray-800"
                          )}
                        >
                          <tab.icon className="h-4 w-4" />
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    {activeTab === "specifications" && (
                      <div className="grid md:grid-cols-2 gap-4" role="tabpanel">
                        {product.specifications.map((spec, index) => (
                          <div
                            key={index}
                            className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                          >
                            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                              {isAr ? spec.nameAr : spec.name}
                            </p>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {spec.value} {spec.unit ? ` ${spec.unit}` : ""}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === "applications" && (
                      <div className="grid sm:grid-cols-2 gap-3" role="tabpanel">
                        {product.applications.map((app, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                          >
                            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                            <span className="text-gray-700 dark:text-gray-300">
                              {isAr ? product.applicationsAr[index] : app}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {activeTab === "standards" && (
                      <div className="space-y-3" role="tabpanel">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                            {isAr ? "المعايير المطبقة" : "Applicable Standards"}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {product.standards.map((std, index) => (
                              <span
                                key={index}
                                className="px-3 py-1.5 text-sm rounded-lg bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                              >
                                {std}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                            {isAr ? "الشهادات" : "Certifications"}
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {product.certifications.map((cert, index) => (
                              <span
                                key={index}
                                className="px-3 py-1.5 text-sm rounded-lg bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300 border border-green-200 dark:border-green-800"
                              >
                                {cert}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <Button size="lg" className="gap-2" href={`/${locale}/contact?product=${product.slug}`}>
                        {t.products.requestQuote}
                        <ArrowLeft className={cn("h-5 w-5", isAr && "rotate-180")} />
                    </Button>
                    {product.pdfUrl && (
                      <a
                        href={product.pdfUrl}
                        download
                        className="inline-flex items-center gap-2 px-6 py-3 text-lg font-medium text-blue-700 border-2 border-blue-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      >
                        <FileText className="h-5 w-5" />
                        {t.products.downloadSpecs}
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="text-xl">
                    {isAr ? "معلومات سريعة" : "Quick Info"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {product.specifications.slice(0, 5).map((spec, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-500 dark:text-gray-400">
                          {isAr ? spec.nameAr : spec.name}
                        </span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {spec.value} {spec.unit || ""}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                    <a
                      href={`/${locale}/contact?product=${product.slug}`}
                      className="block w-full text-center px-4 py-3 bg-blue-700 text-white rounded-lg font-medium hover:bg-blue-800 transition-colors"
                    >
                      {t.products.requestQuote}
                    </a>
                    {product.pdfUrl && (
                      <a
                        href={product.pdfUrl}
                        download
                        className="block w-full text-center px-4 py-3 border-2 border-blue-700 text-blue-700 rounded-lg font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                      >
                        <FileText className="h-5 w-5 inline-block mr-2" />
                        {t.products.downloadSpecs}
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Related Products */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="text-xl">
                    {isAr ? "منتجات ذات صلة" : "Related Products"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {products
                      .filter((p) => p.category === product.category && p.id !== product.id)
                      .slice(0, 3)
                      .map((related) => (
                        <Link
                          key={related.id}
                          href={`/${locale}/products/${related.slug}`}
                          className="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <p className="font-medium text-gray-900 dark:text-white text-sm">
                            {isAr ? related.nameAr : related.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {isAr ? related.categoryAr : related.category}
                          </p>
                        </Link>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}