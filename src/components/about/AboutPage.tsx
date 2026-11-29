"use client";

import { Trophy, Shield, Factory, Globe, Leaf, Users, Target, Lightbulb, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";
import { companyInfo } from "@/data/company";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Pre-compute years of experience at build time
const YEARS_OF_EXPERIENCE = new Date().getFullYear() - companyInfo.founded;

interface AboutPageProps {
  locale: Locale;
}

export function AboutPage({ locale }: AboutPageProps) {
  const isAr = locale === "ar";
  const direction = getDirection(locale);
  const t = getTranslation(locale);

  const advantages = [
    {
      icon: Shield,
      title: isAr ? "جودة فائقة" : "Superior Quality",
      description: isAr
        ? "أنابيب UPVC بأعلى قوة هيدروستاتيكية طويلة المدى بين جميع المواد البلاستيكية الحرارية"
        : "UPVC pipes with the highest long-term hydrostatic strength of any thermoplastic material",
    },
    {
      icon: Award,
      title: isAr ? "معتمدة دولياً" : "Internationally Certified",
      description: isAr
        ? "حاصلة على شهادات أيزو 9001، 14001، 45001، WRAS، SASO، DIN، BSI والمواصفات المصرية"
        : "ISO 9001, 14001, 45001, WRAS, SASO, DIN, BSI and Egyptian Standards certified",
    },
    {
      icon: Leaf,
      title: isAr ? "عمر افتراضي 50+ سنة" : "50+ Years Service Life",
      description: isAr
        ? "مصممة لتدوم أكثر من 50 عاماً في ظروف التركيب والتشغيل المناسبة"
        : "Designed to last over 50 years under proper installation and operating conditions",
    },
    {
      icon: Factory,
      title: isAr ? "مقاومة للتآكل والكيميائيات" : "Corrosion & Chemical Resistant",
      description: isAr
        ? "مقاومة ممتازة للتآكل، الأحماض، القلويات، ومعظم المواد الكيميائية"
        : "Excellent resistance to corrosion, acids, alkalis, and most chemicals",
    },
    {
      icon: Lightbulb,
      title: isAr ? "تركيب سهل وسريع" : "Easy & Fast Installation",
      description: isAr
        ? "خفيفة الوزن مع وصلات حلقة مطاطية للتركيب السريع دون معدات ثقيلة"
        : "Lightweight with rubber ring joints for quick installation without heavy equipment",
    },
    {
      icon: Globe,
      title: isAr ? "صديقة للبيئة" : "Environmentally Friendly",
      description: isAr
        ? "قابلة لإعادة التدوير 100%، خالية من الرصاص، وبرنامج الأنابيب الخضراء للاستدامة"
        : "100% recyclable, lead-free, and Green Pipes sustainability program",
    },
  ];

  const applications = [
    { icon: "💧", title: isAr ? "مياه الشرب" : "Potable Water", desc: isAr ? "شبكات توزيع مياه الشرب النظيفة" : "Clean drinking water distribution networks" },
    { icon: "🌾", title: isAr ? "الري الزراعي" : "Agricultural Irrigation", desc: isAr ? "أنظمة الري الحديثة والتقليدية" : "Modern and traditional irrigation systems" },
    { icon: "🏭", title: isAr ? "الصرف الصناعي" : "Industrial Drainage", desc: isAr ? "التعامل مع النفايات الصناعية والكيميائية" : "Handling industrial and chemical waste" },
    { icon: "🏙️", title: isAr ? "الصرف الصحي البلدي" : "Municipal Sewerage", desc: isAr ? "شبكات الصرف الصحي للمدن والمجتمعات" : "City and community sewerage networks" },
    { icon: "📡", title: isAr ? "حماية الكابلات" : "Cable Protection", desc: isAr ? "قنوات للألياف البصرية وكابلات الاتصالات" : "Ducts for fiber optic and telecom cables" },
    { icon: "🌧️", title: isAr ? "تصريف مياه الأمطار" : "Storm Water Drainage", desc: isAr ? "أنظمة تجميع وتصريف مياه الأمطار" : "Rainwater collection and drainage systems" },
  ];

  const values = [
    { icon: Target, title: isAr ? "التميز" : "Excellence", desc: isAr ? "السعي المستمر لأعلى معايير الجودة في كل منتج" : "Continuous pursuit of highest quality standards in every product" },
    { icon: Users, title: isAr ? "النزاهة" : "Integrity", desc: isAr ? "الشفافية والأمانة في جميع تعاملاتنا مع العملاء والشركاء" : "Transparency and honesty in all dealings with customers and partners" },
    { icon: Lightbulb, title: isAr ? "الابتكار" : "Innovation", desc: isAr ? "استثمار مستمر في التكنولوجيا وتطوير المنتجات" : "Continuous investment in technology and product development" },
    { icon: Leaf, title: isAr ? "الاستدامة" : "Sustainability", desc: isAr ? "الالتزام بالمسؤولية البيئية وتقليل البصمة الكربونية" : "Commitment to environmental responsibility and reducing carbon footprint" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir={direction}>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6 dark:bg-blue-900/30 dark:text-blue-300">
                {isAr ? "تأسست عام 1995" : "Established 1995"}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
                {t.about.title}
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-xl leading-relaxed">
                {t.about.subtitle}
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-xl">
                {isAr ? companyInfo.descriptionAr : companyInfo.description}
              </p>
              <Button size="lg" href={`/${locale}/contact`}>
                  {t.hero.cta}
                  <ArrowRight className={cn("h-5 w-5", isAr && "rotate-180")} />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <StatBox
                value={companyInfo.capacity}
                valueAr={companyInfo.capacityAr}
                label={isAr ? "الطاقة الإنتاجية السنوية" : "Annual Capacity"}
                icon={Factory}
                locale={locale}
              />
              <StatBox
                value={companyInfo.employees.toLocaleString()}
                label={isAr ? "فريق العمل" : "Team Members"}
                icon={Users}
                locale={locale}
              />
              <StatBox
                value={YEARS_OF_EXPERIENCE.toString()}
                label={isAr ? "سنوات الخبرة" : "Years Experience"}
                icon={Trophy}
                locale={locale}
              />
              <StatBox
                value="15+"
                label={isAr ? "دولة مصدرة إليها" : "Export Countries"}
                icon={Globe}
                locale={locale}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Company History */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-600 to-gray-800">
                  <Factory className="h-24 w-24 text-white/30" />
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 lg:-right-10 bg-white dark:bg-gray-900 rounded-xl shadow-xl p-6 max-w-xs border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {isAr ? "رسالتنا" : "Our Mission"}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {isAr
                    ? "توفير حلول أنابيب UPVC عالية الجودة وموثوقة تلبي احتياجات البنية التحتية للمياه والصرف الصحي مع الالتزام بأعلى معايير الجودة والبيئة والسلامة."
                    : "Providing high-quality, reliable UPVC piping solutions that meet water and sewerage infrastructure needs while adhering to the highest quality, environmental, and safety standards."}
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                {t.about.history}
              </h2>
              <div className="space-y-6 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  {isAr
                    ? "تأسست شركة الفجر للأنابيب في عام 1995 برؤية واضحة: أن تصبح المزود الرائد لحلول أنابيب UPVC عالية الجودة في مصر والشرق الأوسط. بدأت الشركة كمنشأة تصنيع متواضعة وتطورت على مر العقود لتصبح واحدة من أكبر مصنعي أنابيب UPVC في المنطقة."
                    : "Al Fagr Pipes was established in 1995 with a clear vision: to become the leading provider of high-quality UPVC piping solutions in Egypt and the Middle East. The company started as a modest manufacturing facility and evolved over decades to become one of the largest UPVC pipe manufacturers in the region."}
                </p>
                <p>
                  {isAr
                    ? "على مر السنين، استثمرنا باستمرار في التكنولوجيا الحديثة، وتوسعنا في خطوط الإنتاج، وحصلنا على شهادات الجودة الدولية الرئيسية. اليوم، يعمل مصنعنا المتطور في الصالحية الجديدة بطاقة إنتاجية تصل إلى 50,000 طن سنوياً، ويخدم عملاء في أكثر من 15 دولة."
                    : "Over the years, we have continuously invested in modern technology, expanded production lines, and obtained major international quality certifications. Today, our state-of-the-art facility in Al Salehia Al Jadida operates at 50,000 tons annual capacity, serving clients in 15+ countries."}
                </p>
                <p>
                  {isAr
                    ? "يظل التزامنا ثابتاً: تقديم منتجات تتجاوز توقعات العملاء، مع الحفاظ على مسؤوليتنا تجاه البيئة والمجتمعات التي نخدمها."
                    : "Our commitment remains steadfast: delivering products that exceed customer expectations while maintaining our responsibility to the environment and communities we serve."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {isAr ? "رسالتنا، رؤيتنا، قيمنا" : "Mission, Vision & Values"}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <MissionVisionCard
              icon={Target}
              title={t.about.mission}
              content={isAr
                ? "توفير حلول أنابيب UPVC مبتكرة وعالية الجودة تلبي احتياجات البنية التحتية العالمية مع الحفاظ على أعلى معايير السلامة والجودة والاستدامة البيئية."
                : "Providing innovative, high-quality UPVC piping solutions that meet global infrastructure needs while maintaining the highest standards of safety, quality, and environmental sustainability."}
              locale={locale}
            />
            <MissionVisionCard
              icon={Lightbulb}
              title={t.about.vision}
              content={isAr
                ? "أن نكون الشركة الرائدة عالمياً في حلول أنابيب UPVC، معترفاً بنا للتميز في الجودة، الابتكار، والمسؤولية البيئية."
                : "To be the globally recognized leader in UPVC piping solutions, renowned for excellence in quality, innovation, and environmental responsibility."}
              locale={locale}
            />
            <MissionVisionCard
              icon={Leaf}
              title={t.about.values}
              content={isAr
                ? "التميز، النزاهة، الابتكار، والاستدامة - هذه القيم الأساسية توجه كل قرار نتخذه وكل منتج نصنعه."
                : "Excellence, Integrity, Innovation, and Sustainability - these core values guide every decision we make and every product we manufacture."}
              locale={locale}
            />
          </div>

          {/* Core Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-300">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {value.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t.about.advantages}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {isAr
                ? "لماذا تختار أنابيب الفجر UPVC لمشروعك القادم؟"
                : "Why choose Al Fagr UPVC pipes for your next project?"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((adv, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-300 mb-4">
                  <adv.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {adv.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {adv.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t.about.applications}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {isAr
                ? "منتجاتنا تخدم مجموعة واسعة من التطبيقات في مختلف القطاعات"
                : "Our products serve a wide range of applications across various sectors"}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((app, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-shadow">
                <div className="text-4xl mb-4">{app.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {app.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {app.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-700 dark:bg-blue-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {isAr ? "شريكك الموثوق لحلول الأنابيب" : "Your Trusted Partner for Piping Solutions"}
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            {isAr
              ? "تواصل مع فريق الخبراء لمناقشة متطلبات مشروعك والحصول على استشارة تقنية مجانية"
              : "Contact our expert team to discuss your project requirements and get free technical consultation"}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2" href={`/${locale}/contact`}>
                {t.hero.cta}
                <ArrowRight className={cn("h-5 w-5", isAr && "rotate-180")} />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white/10" href={`/${locale}/products`}>
                {t.hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function StatBox({ value, valueAr, label, icon: Icon, locale }: { value: string; valueAr?: string; label: string; icon: React.ComponentType<{ className?: string }>; locale: Locale }) {
  const isAr = locale === "ar";
  return (
    <div className="p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-center">
      <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-300">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
        {isAr && valueAr ? valueAr : value}
      </p>
      <p className="text-gray-600 dark:text-gray-400 text-sm">{label}</p>
    </div>
  );
}

function MissionVisionCard({ icon: Icon, title, content, locale }: { icon: React.ComponentType<{ className?: string }>; title: string; content: string; locale: Locale }) {
  const isAr = locale === "ar";
  return (
    <Card className="p-6 h-full">
      <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-300 mb-4">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
        {content}
      </p>
    </Card>
  );
}