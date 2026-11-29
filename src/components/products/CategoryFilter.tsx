import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Locale } from "@/lib/i18n";
import { Product } from "@/types";

interface CategoryFilterProps {
  categories: { slug: string; name: string; nameAr: string }[];
  selectedCategory: string;
  locale: Locale;
  products: Product[];
}

export function CategoryFilter({ categories, selectedCategory, locale, products }: CategoryFilterProps) {
  const isAr = locale === "ar";

  const categoryCounts = categories.map((cat) => ({
    ...cat,
    count: products.filter((p) => p.category === cat.name).length,
  }));

  const getCategoryUrl = (slug: string) => {
    if (slug === "all") {
      return `/${locale}/products`;
    }
    return `/${locale}/products?category=${slug}`;
  };

  return (
    <div className="sticky top-24 space-y-4">
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {isAr ? "الفئات" : "Categories"}
        </h3>

        <nav aria-label="Product categories">
          <ul className="space-y-1">
            <li>
              <Link
                href={getCategoryUrl("all")}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2.5 text-sm rounded-lg transition-colors",
                  selectedCategory === "all"
                    ? "bg-blue-50 text-blue-700 font-medium dark:bg-blue-900/30 dark:text-blue-300"
                    : "text-gray-600 hover:text-blue-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-blue-300 dark:hover:bg-gray-800"
                )}
                aria-current={selectedCategory === "all" ? "page" : undefined}
              >
                <span>{isAr ? "جميع المنتجات" : "All Products"}</span>
                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                  {products.length}
                </span>
              </Link>
            </li>
            {categoryCounts.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={getCategoryUrl(cat.slug)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2.5 text-sm rounded-lg transition-colors",
                    selectedCategory === cat.slug
                      ? "bg-blue-50 text-blue-700 font-medium dark:bg-blue-900/30 dark:text-blue-300"
                      : "text-gray-600 hover:text-blue-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-blue-300 dark:hover:bg-gray-800"
                  )}
                  aria-current={selectedCategory === cat.slug ? "page" : undefined}
                >
                  <span>{isAr ? cat.nameAr : cat.name}</span>
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                    {cat.count}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Quick Contact Card */}
      <div className="bg-blue-700 dark:bg-blue-800 rounded-xl p-6 text-white">
        <h4 className="font-semibold text-lg mb-2">
          {isAr ? "تحتاج مساعدة؟" : "Need Help?"}
        </h4>
        <p className="text-blue-100 text-sm mb-4">
          {isAr
            ? "فريقنا الفني متاح لمساعدتك في اختيار المنتج المناسب"
            : "Our technical team is available to help you choose the right product"}
        </p>
        <Link
          href={`/${locale}/contact`}
          className="inline-flex items-center px-4 py-2 text-sm font-medium text-blue-700 bg-white rounded-lg hover:bg-blue-50 transition-colors"
        >
          {isAr ? "تواصل معنا" : "Contact Us"}
          <ChevronRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}