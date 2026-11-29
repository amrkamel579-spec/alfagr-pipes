"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Globe, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { navigation } from "@/data/company";
import { Locale, getTranslation } from "@/lib/i18n";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const pathname = usePathname();
  const t = getTranslation(locale);
  const isRtl = locale === "ar";

  const isActive = (href: string) => {
    if (href === "/") return pathname === `/${locale}` || pathname === `/${locale}/`;
    return pathname.startsWith(`/${locale}${href}`);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 dark:bg-gray-900/95 dark:border-gray-800">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center space-x-2" aria-label={t.nav.home}>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-700">
              <span className="text-white font-bold text-xl">AF</span>
            </div>
            <span className="hidden sm:block text-2xl font-bold text-blue-700 dark:text-blue-300">
              {locale === "en" ? "Al Fagr Pipes" : "شركة الفجر لصناعة المواسير البلاستيك"}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-1">
            {navigation.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                locale={locale}
                isActive={isActive(item.href)}
                dropdownOpen={dropdownOpen}
                setDropdownOpen={setDropdownOpen}
                isRtl={isRtl}
              />
            ))}
          </div>

          {/* Search, Language Switcher & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* Search Button (Desktop) */}
            <a
              href={`/${locale}/products`}
              className="hidden sm:flex items-center space-x-1 px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-300 transition-colors"
              aria-label={locale === "en" ? "Search products" : "البحث في المنتجات"}
            >
              <Search className="h-4 w-4" />
              <span>{locale === "en" ? "Search" : "بحث"}</span>
            </a>
            <LanguageSwitcher locale={locale} pathname={pathname} />
            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <MobileNavItem
                  key={item.href}
                  item={item}
                  locale={locale}
                  isActive={isActive(item.href)}
                  isRtl={isRtl}
                />
              ))}
            </div>
          </div>
        )}

        {/* Dropdown Menu */}
        {dropdownOpen && (
          <DropdownMenu
            item={navigation.find((n) => n.href === dropdownOpen)!}
            locale={locale}
            isRtl={isRtl}
            onClose={() => setDropdownOpen(null)}
          />
        )}
      </nav>
    </header>
  );
}

function NavItem({
  item,
  locale,
  isActive,
  dropdownOpen,
  setDropdownOpen,
  isRtl,
}: {
  item: typeof navigation[0];
  locale: Locale;
  isActive: boolean;
  dropdownOpen: string | null;
  setDropdownOpen: (href: string | null) => void;
  isRtl: boolean;
}) {
  const t = getTranslation(locale);
  const children = item.children || [];
  const hasChildren = children.length > 0;
  const isOpen = dropdownOpen === item.href;
  const hasHref = item.href && item.href !== "#";

  if (hasChildren && hasHref) {
    // Has both children and href - render as clickable link with dropdown
    return (
      <div className="relative" onMouseEnter={() => setDropdownOpen(item.href)} onMouseLeave={() => setDropdownOpen(null)}>
        <Link
          href={`/${locale}${item.href}`}
          className={cn(
            "flex items-center space-x-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
            isActive
              ? "text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/20"
              : "text-gray-700 hover:text-blue-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-blue-300 dark:hover:bg-gray-800",
            isRtl && "flex-row-reverse"
          )}
          aria-current={isActive ? "page" : undefined}
          aria-haspopup="true"
          aria-expanded={isOpen}
        >
          <span>{locale === "ar" ? item.labelAr : item.label}</span>
          <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
        </Link>
        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute left-0 top-full z-50 mt-1 w-56 rounded-lg bg-white shadow-lg border border-gray-200 dark:bg-gray-900 dark:border-gray-700 py-1">
            {children.map((child) => (
              <Link
                key={child.href}
                href={`/${locale}${child.href}`}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
                onClick={() => setDropdownOpen(null)}
              >
                {locale === "ar" ? child.labelAr : child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (hasChildren) {
    return (
      <div className="relative" onMouseEnter={() => setDropdownOpen(item.href)} onMouseLeave={() => setDropdownOpen(null)}>
        <button
          className={cn(
            "flex items-center space-x-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
            isActive
              ? "text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/20"
              : "text-gray-700 hover:text-blue-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-blue-300 dark:hover:bg-gray-800",
            isRtl && "flex-row-reverse"
          )}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <span>{locale === "ar" ? item.labelAr : item.label}</span>
          <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
        </button>
      </div>
    );
  }

  return (
    <Link
      href={`/${locale}${item.href}`}
      className={cn(
        "px-3 py-2 text-sm font-medium rounded-lg transition-colors",
        isActive
          ? "text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/20"
          : "text-gray-700 hover:text-blue-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-blue-300 dark:hover:bg-gray-800"
      )}
      aria-current={isActive ? "page" : undefined}
    >
      {locale === "ar" ? item.labelAr : item.label}
    </Link>
  );
}

function MobileNavItem({
  item,
  locale,
  isActive,
  isRtl,
}: {
  item: typeof navigation[0];
  locale: Locale;
  isActive: boolean;
  isRtl: boolean;
}) {
  const children = item.children || [];
  const hasChildren = children.length > 0;

  if (hasChildren) {
    return (
      <div className="space-y-1 pl-4 border-l-2 border-gray-200 dark:border-gray-700">
        {children.map((child) => (
          <Link
            key={child.href}
            href={`/${locale}${child.href}`}
            className={cn(
              "block px-3 py-2 text-sm rounded-lg transition-colors",
              isActive
                ? "text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/20"
                : "text-gray-600 hover:text-blue-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-blue-300 dark:hover:bg-gray-800"
            )}
          >
            {locale === "ar" ? child.labelAr : child.label}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <Link
      href={`/${locale}${item.href}`}
      className={cn(
        "block px-3 py-2 text-base font-medium rounded-lg transition-colors",
        isActive
          ? "text-blue-700 bg-blue-50 dark:text-blue-300 dark:bg-blue-900/20"
          : "text-gray-700 hover:text-blue-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:text-blue-300 dark:hover:bg-gray-800"
      )}
    >
      {locale === "ar" ? item.labelAr : item.label}
    </Link>
  );
}

function DropdownMenu({
  item,
  locale,
  isRtl,
  onClose,
}: {
  item: typeof navigation[0];
  locale: Locale;
  isRtl: boolean;
  onClose: () => void;
}) {
  if (!item.children) return null;

  return (
    <div
      className="absolute left-0 top-full z-50 mt-1 w-64 rounded-lg bg-white shadow-lg border border-gray-200 dark:bg-gray-900 dark:border-gray-700"
      role="menu"
      onMouseLeave={onClose}
    >
      <div className="py-1">
        {item.children.map((child) => (
          <Link
            key={child.href}
            href={`/${locale}${child.href}`}
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-700 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-blue-300"
            role="menuitem"
            onClick={onClose}
          >
            {locale === "ar" ? child.labelAr : child.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function LanguageSwitcher({ locale, pathname }: { locale: Locale; pathname: string }) {
  const t = getTranslation(locale);
  const otherLocale = locale === "en" ? "ar" : "en";
  const currentPath = pathname === `/${locale}` || pathname === `/${locale}/` ? "" : pathname.replace(`/${locale}`, "");

  return (
    <Link
      href={`/${otherLocale}${currentPath}`}
      className="flex items-center space-x-1 px-2 py-1 text-sm font-medium text-gray-700 hover:text-blue-700 dark:text-gray-300 dark:hover:text-blue-300 transition-colors"
      aria-label={locale === "en" ? "Switch to Arabic" : "التحول للإنجليزية"}
    >
      <Globe className="h-4 w-4" />
      <span>{locale === "en" ? "AR" : "EN"}</span>
    </Link>
  );
}