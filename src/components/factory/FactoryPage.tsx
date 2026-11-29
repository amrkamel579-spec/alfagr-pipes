"use client";

import { Factory, Shield, CheckCircle, Award, Truck, Zap, Leaf, Users, Settings, Package, Search, Microscope, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";
import { companyInfo } from "@/data/company";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface FactoryPageProps {
  locale: Locale;
}

export function FactoryPage({ locale }: FactoryPageProps) {
  const isAr = locale === "ar";
  const direction = getDirection(locale);
  const t = getTranslation(locale);

  const features = [
    { icon: Zap, title: isAr ? "خطوط بثق حديثة" : "Modern Extrusion Lines", desc: isAr ? "3 خطوط بثق متطورة بتقنية Industry 4.0" : "3 state-of-the-art extrusion lines with Industry 4.0 technology" },
    { icon: Settings, title: isAr ? "أنظمة خلط آلية" : "Automated Compounding", desc: isAr ? "أنظمة خلط ومركبة دقيقة وموحدة" : "Precise and consistent mixing and compounding systems" },
    { icon: Microscope, title: isAr ? "مختبر جودة متكامل" : "Integrated QC Lab", desc: isAr ? "مختبر مجهز بأحدث أجهزة الاختبار والمعايرة" : "Fully equipped lab with latest testing and calibration equipment" },
    { icon: Package, title: isAr ? "تغليف آلي" : "Automated Packaging", desc: isAr ? "خط تغليف آلي للحفاظ على جودة المنتج" : "Automated packaging line maintaining product quality" },
    { icon: Truck, title: isAr ? "مستودعات واسعة" : "Extensive Warehousing", desc: isAr ? "سعة تخزين كبيرة للتسليم السريع" : "Large storage capacity for rapid delivery" },
    { icon: Leaf, title: isAr ? "أنظمة صديقة للبيئة" : "Eco-Friendly Systems", desc: isAr ? "أنظمة تبريد مغلقة وتقليل استهلاك الطاقة" : "Closed-loop cooling systems and energy reduction" },
  ];

  const qualityTests = [
    { name: isAr ? "اختبار الأبعاد" : "Dimensional Test", standard: "ISO 3126 / ASTM D2122", desc: isAr ? "فحص الأقطار الخارجية والداخلية، السمك، والطول" : "Outer/inner diameter, wall thickness, length verification" },
    { name: isAr ? "اختبار الضغط الهيدروستاتيكي" : "Hydrostatic Pressure Test", standard: "ISO 1167 / ASTM D1598", desc: isAr ? "اختبار تحمل الضغط طويل المدى وقصير المدى" : "Long-term and short-term pressure resistance" },
    { name: isAr ? "اختبار الصدمة" : "Impact Resistance Test", standard: "ISO 3127 / ASTM D2444", desc: isAr ? "مقاومة الصدمة الخارجية عند درجات حرارة مختلفة" : "External impact resistance at various temperatures" },
    { name: isAr ? "اختبار الانضغاط الدائري" : "Ring Stiffness Test", standard: "ISO 9969 / ASTM D2412", desc: isAr ? "صلابة الأنابيب للجاذبية والصرف الصحي" : "Pipe stiffness for gravity and sewer applications" },
    { name: isAr ? "اختبار استخراج الفينيل كلورايد" : "VCM Migration Test", standard: "EN 12873 / ISO 6401", desc: isAr ? "ضمان سلامة مياه الشرب" : "Ensuring potable water safety" },
    { name: isAr ? "اختبار الاستقرار الحراري" : "Thermal Stability Test", standard: "ISO 182-3 / ASTM D3350", desc: isAr ? "مقاومة التحلل الحراري أثناء المعالجة" : "Resistance to thermal degradation during processing" },
  ];

  const certifications = [
    { name: "ISO 9001:2015", desc: isAr ? "نظام إدارة الجودة" : "Quality Management" },
    { name: "ISO 14001:2015", desc: isAr ? "نظام الإدارة البيئية" : "Environmental Management" },
    { name: "ISO 45001:2018", desc: isAr ? "الصحة والسلامة المهنية" : "Occupational Health & Safety" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir={direction}>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6 dark:bg-blue-900/30 dark:text-blue-300">
                {isAr ? "مصنع الصالحية الجديدة" : "Al Salehia Al Jadida Facility"}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
                {t.factory.title}
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl leading-relaxed">
                {t.factory.subtitle}
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <StatBox
                  value={companyInfo.capacity}
                  valueAr={companyInfo.capacityAr}
                  label={t.factory.capacity}
                  icon={Factory}
                  locale={locale}
                />
                <StatBox
                  value={companyInfo.employees.toLocaleString()}
                  label={t.factory.employees}
                  icon={Users}
                  locale={locale}
                />
                <StatBox
                  value={companyInfo.founded.toString()}
                  label={t.factory.founded}
                  icon={Award}
                  locale={locale}
                />
                <StatBox
                  value="3"
                  label={isAr ? "خطوط إنتاج" : "Production Lines"}
                  icon={Settings}
                  locale={locale}
                />
              </div>
              <Button size="lg" asChild>
                <Link href={`/${locale}/contact`}>
                  {t.hero.cta}
                  <ArrowRight className={cn("h-5 w-5", isAr && "rotate-180")} />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-600 to-gray-800">
                  <Factory className="h-32 w-32 text-white/30" />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 lg:-right-10 bg-white dark:bg-gray-900 rounded-xl shadow-xl p-6 max-w-xs border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {isAr ? "تقنية Industry 4.0" : "Industry 4.0 Technology"}
                </h3>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> {isAr ? "مراقبة فورية للجودة" : "Real-time quality monitoring"}</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> {isAr ? "تحليلات بيانات متقدمة" : "Advanced data analytics"}</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> {isAr ? "صيانة تنبؤية" : "Predictive maintenance"}</li>
                  <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> {isAr ? "تتبع كامل للمنتج" : "Full product traceability"}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Factory Features */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t.factory.technology}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {isAr
                ? "مصنعنا مجهز بأحدث التقنيات لضمان أعلى مستويات الجودة والكفاءة"
                : "Our facility is equipped with the latest technology ensuring highest quality and efficiency levels"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-shadow h-full">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-300 mb-4">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t.factory.qualityControl}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {isAr
                ? "نظام شامل لضبط الجودة في كل مرحلة من مراحل الإنتاج"
                : "Comprehensive quality control system at every production stage"}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="pb-3 font-semibold text-gray-900 dark:text-white">{isAr ? "الاختبار" : "Test"}</th>
                  <th className="pb-3 font-semibold text-gray-900 dark:text-white">{isAr ? "المعيار" : "Standard"}</th>
                  <th className="pb-3 font-semibold text-gray-900 dark:text-white">{isAr ? "الوصف" : "Description"}</th>
                </tr>
              </thead>
              <tbody>
                {qualityTests.map((test, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/50">
                    <td className="py-4 font-medium text-gray-900 dark:text-white">{test.name}</td>
                    <td className="py-4 text-blue-700 dark:text-blue-300 font-mono text-sm">{test.standard}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{test.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Certifications */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="p-6 text-center border-blue-200 dark:border-blue-800">
                <Award className="h-10 w-10 mx-auto mb-3 text-blue-700 dark:text-blue-300" />
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{cert.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{cert.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Production Process */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {isAr ? "عملية الإنتاج" : "Production Process"}
            </h2>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {[
              { step: 1, title: isAr ? "المواد الخام" : "Raw Materials", desc: isAr ? "راتنجات UPVC عالية الجودة" : "Premium UPVC resins", icon: Package },
              { step: 2, title: isAr ? "الخلط والمركبة" : "Mixing & Compounding", desc: isAr ? "خلط دقيق مع الإضافات" : "Precise mixing with additives", icon: Settings },
              { step: 3, title: isAr ? "البثق" : "Extrusion", desc: isAr ? "تشكيل الأنابيب تحت حرارة محكومة" : "Pipe forming under controlled heat", icon: Zap },
              { step: 4, title: isAr ? "التبريد والتحجيم" : "Cooling & Sizing", desc: isAr ? "تبريد بفراغ للتحكم بالأبعاد" : "Vacuum cooling for dimensional control", icon: Search },
              { step: 5, title: isAr ? "القطع والفحص" : "Cutting & Inspection", desc: isAr ? "قطع للأطوال القياسية وفحص جودة" : "Cut to standard lengths & QC", icon: Microscope },
            ].map((stage) => (
              <div key={stage.step} className="relative">
                <Card className="p-6 text-center h-full">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-300 text-xl font-bold">
                    {stage.step}
                  </div>
                  <stage.icon className="h-8 w-8 mx-auto mb-3 text-gray-600 dark:text-gray-400" />
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{stage.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{stage.desc}</p>
                </Card>
                {stage.step < 5 && (
                  <div className="absolute top-6 right-0 w-full h-1 bg-gray-200 dark:bg-gray-700" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                {isAr ? "موقع المصنع" : "Factory Location"}
              </h2>
              <div className="space-y-6">
                <div className="p-6 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <Factory className="h-5 w-5 text-blue-700" />
                    {isAr ? "العنوان" : "Address"}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {isAr ? companyInfo.factory.streetAr : companyInfo.factory.street}<br />
                    {isAr ? companyInfo.factory.cityAr : companyInfo.factory.city}, {isAr ? companyInfo.factory.countryAr : companyInfo.factory.country}
                  </p>
                </div>
                <div className="p-6 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <Truck className="h-5 w-5 text-blue-700" />
                    {isAr ? "مزايا الموقع" : "Location Advantages"}
                  </h3>
                  <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> {isAr ? "في المنطقة الصناعية الأولى" : "In First Industrial Zone"}</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> {isAr ? "قريب من الموانئ الرئيسية" : "Near major ports"}</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> {isAr ? "وصول سهل للطرق السريعة" : "Easy highway access"}</li>
                    <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-600" /> {isAr ? "بنية تحتية صناعية متكاملة" : "Integrated industrial infrastructure"}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="aspect-video rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-600 to-gray-800">
                <div className="text-center text-white p-8">
                  <MapPin className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="text-xl font-medium">{isAr ? "موقع المصنع على الخريطة" : "Factory Location on Map"}</p>
                  <p className="text-gray-300 mt-2">{isAr ? "الصالحية الجديدة، مصر" : "Al Salehia Al Jadida, Egypt"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-700 dark:bg-blue-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {isAr ? "تريد زيارة مصنعنا؟" : "Want to Visit Our Factory?"}
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            {isAr
              ? "نرحب بزيارات العملاء والمشترين المحتملين. رتب موعداً للجولة المصحوبة بمرشدين."
              : "We welcome client and prospective buyer visits. Schedule a guided tour appointment."}
          </p>
          <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2" href={`/${locale}/contact`}>
              {t.hero.cta}
              <ArrowRight className={cn("h-5 w-5", isAr && "rotate-180")} />
            </Button>
        </div>
      </section>
    </div>
  );
}

function StatBox({ value, valueAr, label, icon: Icon, locale }: { value: string; valueAr?: string; label: string; icon: React.ComponentType<{ className?: string }>; locale: Locale }) {
  const isAr = locale === "ar";
  return (
    <div className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-center">
      <div className="w-10 h-10 mx-auto mb-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-300">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-xl font-bold text-gray-900 dark:text-white mb-1">
        {isAr && valueAr ? valueAr : value}
      </p>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{label}</p>
    </div>
  );
}