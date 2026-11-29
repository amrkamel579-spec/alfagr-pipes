"use client";

import { Award, FileText, ExternalLink, Calendar, Shield, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";
import { certificates } from "@/data/certificates";
import { cn } from "@/lib/utils";

interface CertificatesPageProps {
  locale: Locale;
}

// Pre-compute active certificates count at build time
const ACTIVE_CERTIFICATES_COUNT = certificates.filter(
  c => c.expiryDate && new Date(c.expiryDate) > new Date()
).length;

export function CertificatesPage({ locale }: CertificatesPageProps) {
  const isAr = locale === "ar";
  const direction = getDirection(locale);
  const t = getTranslation(locale);

  const groupedCerts = certificatesWithStatus.reduce((acc, cert) => {
    const issuer = cert.issuer;
    if (!acc[issuer]) acc[issuer] = [];
    acc[issuer].push(cert);
    return acc;
  }, {} as Record<string, typeof certificatesWithStatus>);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir={direction}>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6 dark:bg-blue-900/30 dark:text-blue-300">
            {certificates.length} {isAr ? "شهادة واعتماد دولي" : "International Certifications & Approvals"}
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            {t.certificates.title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t.certificates.subtitle}
          </p>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            <StatCard
              value={certificates.length}
              label={isAr ? "إجمالي الشهادات" : "Total Certificates"}
              icon={Award}
              color="blue"
              locale={locale}
            />
            <StatCard
              value={new Set(certificates.map(c => c.issuer)).size}
              label={isAr ? "جهات مانحة" : "Issuing Bodies"}
              icon={Shield}
              color="green"
              locale={locale}
            />
            <StatCard
              value={ACTIVE_CERTIFICATES_COUNT}
              label={isAr ? "شهادات سارية" : "Active Certificates"}
              icon={CheckCircle}
              color="purple"
              locale={locale}
            />
            <StatCard
              value={certificates.filter(c => c.pdfUrl).length}
              label={isAr ? "قابلة للتحميل" : "Downloadable"}
              icon={FileText}
              color="orange"
              locale={locale}
            />
          </div>

          {/* Certificates by Issuer */}
          <div className="space-y-12">
            {Object.entries(groupedCerts).map(([issuer, certs]) => (
              <div key={issuer}>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                  <Shield className="h-6 w-6 text-blue-700 dark:text-blue-300" />
                  {issuer}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {certs.map((cert) => (
                    <CertificateCard key={cert.id} certificate={cert} locale={locale} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards Compliance */}
      <section className="py-16 bg-white dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {isAr ? "المعايير الدولية المطبقة" : "International Standards Compliance"}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {isAr
                ? "منتجاتنا متوافقة مع أهم المعايير الدولية والإقليمية"
                : "Our products comply with major international and regional standards"}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "DIN 8061/8062",
              "BS 3505",
              "BS 4346",
              "EN 1401",
              "ISO 4422",
              "ISO 4435",
              "ASTM D3034",
              "ASTM F679",
              "ASTM D1784",
              "ES 4711",
              "ES 1620",
              "WRAS",
            ].map((std) => (
              <div
                key={std}
                className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-center hover:border-blue-500 hover:shadow-md transition-all"
              >
                <span className="font-mono text-sm font-medium text-blue-700 dark:text-blue-300">
                  {std}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-700 dark:bg-blue-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {isAr ? "تحتاج نسخة من شهادة معينة؟" : "Need a Specific Certificate Copy?"}
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            {isAr
              ? "تواصل معنا للحصول على نسخ رسمية من الشهادات أو للاستفسار عن متطلبات اعتماد محددة"
              : "Contact us for official certificate copies or inquiries about specific approval requirements"}
          </p>
          <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2" href={`/${locale}/contact`}>
              {isAr ? "طلب شهادة" : "Request Certificate"}
              <ExternalLink className="h-5 w-5" />
            </Button>
        </div>
      </section>
    </div>
  );
}

// Pre-compute expiry status at build time
const certificatesWithStatus = certificates.map(cert => ({
  ...cert,
  isExpired: cert.expiryDate ? new Date(cert.expiryDate) < new Date() : false,
}));

function CertificateCard({ certificate, locale }: { certificate: any; locale: Locale }) {
  const isAr = locale === "ar";
  const t = getTranslation(locale);
  const isExpired = certificate.isExpired;

  return (
    <Card className="h-full overflow-hidden relative group">
      <div className="absolute top-3 left-3 right-3 flex justify-between">
        <span className={cn(
          "px-2 py-1 text-xs font-medium rounded-full",
          isExpired
            ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
            : "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
        )}>
          {isExpired ? (isAr ? "منتهية" : "Expired") : (isAr ? "سارية" : "Active")}
        </span>
        {certificate.pdfUrl && (
          <a
            href={certificate.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-white/90 dark:bg-gray-900/90 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label={t.certificates.viewCertificate}
          >
            <ExternalLink className="h-4 w-4 text-blue-700 dark:text-blue-300" />
          </a>
        )}
      </div>

      <CardContent className="p-6">
        <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-300">
          <Award className="h-7 w-7" />
        </div>

        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 text-center line-clamp-2">
          {isAr ? certificate.nameAr : certificate.name}
        </h3>

        <div className="space-y-2 text-sm mb-4">
          <div className="flex items-center justify-center gap-1 text-gray-500 dark:text-gray-400">
            <Calendar className="h-3.5 w-3.5" />
            <span>{t.certificates.issueDate}: {new Date(certificate.issueDate).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US")}</span>
          </div>
          {certificate.expiryDate && (
            <div className="flex items-center justify-center gap-1 text-gray-500 dark:text-gray-400">
              <Calendar className="h-3.5 w-3.5" />
              <span className={isExpired ? "text-red-600 dark:text-red-400" : ""}>
                {t.certificates.expiryDate}: {new Date(certificate.expiryDate).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-US")}
              </span>
            </div>
          )}
        </div>

        <p className="text-xs text-gray-500 dark:text-gray-400 text-center line-clamp-3 mb-4">
          {isAr ? certificate.scopeAr : certificate.scope}
        </p>

        <div className="flex items-center justify-center gap-2">
          {certificate.pdfUrl && (
            <a
              href={certificate.pdfUrl}
              download
              className="flex-1 text-center px-3 py-2 text-sm font-medium text-blue-700 border border-blue-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
            >
              <FileText className="h-4 w-4 inline-block ml-1" />
              {t.certificates.downloadPdf}
            </a>
          )}
          <Button variant="outline" size="sm" className="flex-1">
            {t.certificates.viewCertificate}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function StatCard({ value, label, icon: Icon, color, locale }: { value: string | number; label: string; icon: React.ComponentType<{ className?: string }>; color: "blue" | "green" | "purple" | "orange"; locale: Locale }) {
  const colors = {
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    green: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
    purple: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
    orange: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
  };

  return (
    <Card className="p-6 text-center">
      <div className={cn("w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center", colors[color])}>
        <Icon className="h-6 w-6" />
      </div>
      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{value}</p>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{label}</p>
    </Card>
  );
}