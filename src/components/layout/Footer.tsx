"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Globe, Video } from "lucide-react";
import { cn } from "@/lib/utils";
import { companyInfo, navigation } from "@/data/company";
import { Locale, getTranslation } from "@/lib/i18n";

interface FooterProps {
  locale: Locale;
}

// Use build-time year to avoid prerender issues
const BUILD_YEAR = new Date().getFullYear();

export function Footer({ locale }: FooterProps) {
  const t = getTranslation(locale);
  const isRtl = locale === "ar";

  const footerLinks = [
    { label: t.nav.home, href: `/${locale}` },
    { label: t.nav.about, href: `/${locale}/about` },
    { label: t.nav.factory, href: `/${locale}/factory` },
    { label: t.nav.products, href: `/${locale}/products` },
    { label: t.nav.certificates, href: `/${locale}/certificates` },
    { label: t.nav.projects, href: `/${locale}/projects` },
    { label: t.nav.news, href: `/${locale}/news` },
    { label: t.nav.contact, href: `/${locale}/contact` },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800" dir={isRtl ? "rtl" : "ltr"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href={`/${locale}`} className="flex items-center space-x-2 mb-4" aria-label={t.nav.home}>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700">
                <span className="text-white font-bold text-lg">AF</span>
              </div>
              <span className="text-xl font-bold text-blue-700 dark:text-blue-300">
                {locale === "en" ? "Al Fagr for Plastic Pipe Manufacturing & Agricultural Supplies" : "شركة الفجر لصناعة المواسير البلاستيك ومستلزمات الزراعة"}
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
              {locale === "en"
                ? "Leading Egyptian manufacturer of high-quality U.P.V.C and H.D.P.E pipes for water supply, irrigation, drainage, and sewerage applications."
                : "شركة مصرية رائدة في تصنيع مواسير U.P.V.C و H.D.P.E عالية الجودة لإمدادات المياه، الري، الصرف، والصرف الصحي."}
            </p>
            <div className="flex space-x-4">
              {companyInfo.social.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  aria-label={social.platform}
                >
                  {social.icon === "facebook" && <Globe className="h-5 w-5" />}
                  {social.icon === "youtube" && <Video className="h-5 w-5" />}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t.footer.quickLinks}</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t.footer.contactInfo}</h3>
            <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-blue-600" />
                <div>
                  <p className="font-medium">{locale === "en" ? "Head Office" : "المكتب الرئيسي"}</p>
                  <p>{companyInfo.headOffice.street}, {companyInfo.headOffice.city}, {companyInfo.headOffice.country}</p>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-blue-600" />
                <div>
                  <p className="font-medium">{locale === "en" ? "Factory" : "المصنع"}</p>
                  <p>{companyInfo.factory.street}, {companyInfo.factory.city}, {companyInfo.factory.country}</p>
                </div>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-blue-600" />
                <a href={`tel:${companyInfo.phones[0]}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {companyInfo.phones[0]}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-blue-600" />
                <a href={`mailto:${companyInfo.emails[0]}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {companyInfo.emails[0]}
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t.contact.newsletter}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              {locale === "en"
                ? "Subscribe to our newsletter for latest updates and project news."
                : "اشترك في نشرتنا البريدية لأحدث التحديثات وأخبار المشاريع."}
            </p>
            <form className="flex gap-2" action={`/${locale}/contact`} method="POST">
              <input
                type="email"
                name="email"
                placeholder={t.contact.newsletterPlaceholder}
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:placeholder-gray-500"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap"
              >
                {t.contact.subscribe}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              © {BUILD_YEAR} {companyInfo.name}. {t.footer.rights}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t.footer.designedBy} STS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}