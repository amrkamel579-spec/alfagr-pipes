"use client";

import { useState } from "react";
import { Globe, Building2, Filter, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ProjectsPageProps {
  locale: Locale;
}

export function ProjectsPage({ locale }: ProjectsPageProps) {
  const isAr = locale === "ar";
  const direction = getDirection(locale);
  const t = getTranslation(locale);

  const categories = ["all", ...new Set(projects.map((p) => p.category))];
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredProjects = selectedCategory === "all"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir={direction}>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6 dark:bg-blue-900/30 dark:text-blue-300">
            {projects.length} {isAr ? "مشروع ناجح" : "Successful Projects"}
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            {t.projects.title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t.projects.subtitle}
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Project categories">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all",
                    selectedCategory === cat
                      ? "bg-blue-700 text-white shadow-lg"
                      : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-blue-50 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700"
                  )}
                  aria-pressed={selectedCategory === cat}
                >
                  {cat === "all"
                    ? isAr ? "جميع المشاريع" : "All Projects"
                    : isAr
                    ? projects.find(p => p.category === cat)?.categoryAr || cat
                    : cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "primary" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
                aria-label={isAr ? "عرض شبكي" : "Grid view"}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </Button>
              <Button
                variant={viewMode === "list" ? "primary" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
                aria-label={isAr ? "عرض قائمة" : "List view"}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Button>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            {filteredProjects.length} {isAr ? "مشروع" : "project"}{filteredProjects.length !== 1 ? "s" : ""} {isAr ? "موجود" : "found"}
          </p>

          {/* Projects Grid/List */}
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16">
              <Globe className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
                {isAr ? "لا توجد مشاريع" : "No projects found"}
              </h3>
              <p className="mt-2 text-gray-500 dark:text-gray-400">
                {isAr ? "جرب تغيير الفلتر" : "Try changing the filter"}
              </p>
            </div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProjects.map((project) => (
                <ProjectListItem key={project.id} project={project} locale={locale} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-700 dark:bg-blue-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {isAr ? "لديك مشروع قادم؟" : "Have an Upcoming Project?"}
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            {isAr
              ? "شاركنا تفاصيل مشروعك ودعنا نساعدك في اختيار الحلول الأنسب"
              : "Share your project details and let us help you choose the right solutions"}
          </p>
          <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2" asChild>
            <Link href={`/${locale}/contact`} className="text-blue-700 hover:bg-blue-100">
              {t.hero.cta}
              <ArrowRight className={cn("h-5 w-5", isAr && "rotate-180")} />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ project, locale }: { project: any; locale: Locale }) {
  const isAr = locale === "ar";
  const t = getTranslation(locale);

  return (
    <Card className="h-full overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
      <div className="aspect-video bg-gray-100 dark:bg-gray-800 relative overflow-hidden">
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-600 to-gray-800">
          <Building2 className="h-16 w-16 text-white/30" />
        </div>
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-white/90 text-gray-700 dark:bg-gray-900/90 dark:text-gray-300">
            {project.year}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
            {isAr ? project.categoryAr : project.category}
          </span>
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {isAr ? project.titleAr : project.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {isAr ? project.descriptionAr : project.description}
        </p>

        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 gap-2 mb-4">
          <Globe className="h-4 w-4" />
          <span className="truncate">{isAr ? project.locationAr : project.location}</span>
        </div>

        {project.client && (
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 gap-2 mb-4">
            <Building2 className="h-4 w-4" />
            <span className="truncate">{project.client}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {project.productsUsed.slice(0, 2).map((prodId: string, index: number) => (
            <span key={index} className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              Product {index + 1}
            </span>
          ))}
        </div>

        <Button variant="outline" size="sm" className="w-full" href={`/${locale}/projects/${project.id}`}>
            {t.projects.viewProject}
            <ArrowRight className={cn("h-4 w-4 ml-1", isAr && "rotate-180")} />
        </Button>
      </CardContent>
    </Card>
  );
}

function ProjectListItem({ project, locale }: { project: any; locale: Locale }) {
  const isAr = locale === "ar";
  const t = getTranslation(locale);

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-1/3 relative min-h-[200px] bg-gray-100 dark:bg-gray-800">
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-600 to-gray-800">
            <Building2 className="h-16 w-16 text-white/30" />
          </div>
          <div className="absolute top-3 left-3 right-3 flex justify-between">
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-white/90 text-gray-700 dark:bg-gray-900/90 dark:text-gray-300">
              {project.year}
            </span>
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
              {isAr ? project.categoryAr : project.category}
            </span>
          </div>
        </div>
        <div className="md:w-2/3 p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {isAr ? project.titleAr : project.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              {isAr ? project.descriptionAr : project.description}
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1">
                <Globe className="h-4 w-4" />
                {isAr ? project.locationAr : project.location}
              </span>
              {project.client && (
                <span className="flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  {project.client}
                </span>
              )}
            </div>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/${locale}/projects/${project.id}`}>
              {t.projects.viewProject}
              <ArrowRight className={cn("h-4 w-4 ml-1", isAr && "rotate-180")} />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}