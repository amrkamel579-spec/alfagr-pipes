import { MetadataRoute } from "next";
import { locales, defaultLocale } from "@/lib/i18n";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { news } from "@/data/news";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.AlfagrPipes.com";
  const currentDate = new Date();

  const staticPages = [
    "",
    "/about",
    "/about/chairman",
    "/about/advantages",
    "/about/applications",
    "/catalogue",
    "/factory",
    "/products",
    "/certificates",
    "/projects",
    "/news",
    "/contact",
  ];

  const productUrls = products.map((product) => ({
    url: `${baseUrl}/${defaultLocale}/products/${product.slug}`,
    lastModified: currentDate,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: {
      languages: locales.reduce((acc, locale) => {
        acc[locale] = `${baseUrl}/${locale}/products/${product.slug}`;
        return acc;
      }, {} as Record<string, string>),
    },
  }));

  const projectUrls = projects.map((project) => ({
    url: `${baseUrl}/${defaultLocale}/projects/${project.id}`,
    lastModified: new Date(project.year, 0, 1),
    changeFrequency: "yearly" as const,
    priority: 0.7,
    alternates: {
      languages: locales.reduce((acc, locale) => {
        acc[locale] = `${baseUrl}/${locale}/projects/${project.id}`;
        return acc;
      }, {} as Record<string, string>),
    },
  }));

  const newsUrls = news.map((article) => ({
    url: `${baseUrl}/${defaultLocale}/news/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
    alternates: {
      languages: locales.reduce((acc, locale) => {
        acc[locale] = `${baseUrl}/${locale}/news/${article.slug}`;
        return acc;
      }, {} as Record<string, string>),
    },
  }));

  const staticUrls = staticPages.flatMap((page) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${page}`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: page === "" ? 1.0 : 0.8,
      alternates: {
        languages: locales.reduce((acc, l) => {
          acc[l] = `${baseUrl}/${l}${page}`;
          return acc;
        }, {} as Record<string, string>),
      },
    }))
  );

  return [...staticUrls, ...productUrls, ...projectUrls, ...newsUrls];
}