import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string, locale: "en" | "ar" = "en"): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + "...";
}

export function getProductBySlug(products: any[], slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getNewsBySlug(news: any[], slug: string) {
  return news.find((n) => n.slug === slug);
}

export function getProjectsByCategory(projects: any[], category: string) {
  if (category === "all") return projects;
  return projects.filter((p) => p.category === category);
}

export function getUniqueCategories(projects: any[]) {
  return [...new Set(projects.map((p) => p.category))];
}