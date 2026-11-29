"use client";

import Link from "next/link";
import { ArrowRight, Download, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Locale, getTranslation } from "@/lib/i18n";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  locale: Locale;
}

export function ProductCard({ product, locale }: ProductCardProps) {
  const isAr = locale === "ar";
  const t = getTranslation(locale);

  return (
    <Card className="h-full overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
      <div className="aspect-video bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800">
          <FileText className="h-16 w-16 text-white/30" />
        </div>
        <div className="absolute top-3 left-3 right-3 flex justify-between">
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
            {isAr ? product.categoryAr : product.category}
          </span>
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {isAr ? product.nameAr : product.name}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {isAr ? product.shortDescriptionAr : product.shortDescription}
        </p>

        {/* Key Specs Preview */}
        <div className="mb-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-2 gap-3 text-sm">
            {product.specifications.slice(0, 4).map((spec, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-gray-500 dark:text-gray-400 w-24 truncate">
                  {isAr ? spec.nameAr : spec.name}
                </span>
                <span className="font-medium text-gray-900 dark:text-white flex-1 truncate">
                  {spec.value} {spec.unit || ""}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <Button variant="outline" size="sm" href={`/${locale}/products/${product.slug}`} className="flex-1">
              {t.products.viewDetails}
              <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
          {product.pdfUrl && (
            <a
              href={product.pdfUrl}
              download
              className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 border border-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">{t.products.downloadSpecs}</span>
            </a>
          )}
          <Button variant="primary" size="sm" href={`/${locale}/contact?product=${product.slug}`} className="flex-1 sm:w-auto whitespace-nowrap">
              {t.products.requestQuote}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}