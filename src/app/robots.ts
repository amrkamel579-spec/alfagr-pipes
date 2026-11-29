import { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { products } from "@/data/products";
import { projects } from "@/data/projects";
import { news } from "@/data/news";
import { certificates } from "@/data/certificates";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://www.AlfagrPipes.com";

  const staticPaths = [
    "",
    "/about",
    "/factory",
    "/products",
    "/certificates",
    "/projects",
    "/news",
    "/contact",
  ];

  const productPaths = products.map((p) => `/products/${p.slug}`);
  const projectPaths = projects.map((p) => `/projects/${p.id}`);
  const newsPaths = news.map((n) => `/news/${n.slug}`);

  const allPaths = [...staticPaths, ...productPaths, ...projectPaths, ...newsPaths];

  const sitemapUrls = locales.flatMap((locale) =>
    allPaths.map((path) => `${baseUrl}/${locale}${path}`)
  );

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/_next/", "/static/", "/admin/"],
    },
    sitemap: sitemapUrls.map((url) => url.replace(/\/$/, "") + "/sitemap.xml"),
    host: baseUrl,
  };
}