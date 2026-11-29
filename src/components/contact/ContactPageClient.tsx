"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle, AlertCircle, Loader2, Building2, Factory, Printer } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Locale, getTranslation, getDirection } from "@/lib/i18n";
import { companyInfo } from "@/data/company";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

interface ContactPageProps {
  locale: Locale;
  preselectedProduct?: string;
}

export function ContactPageClient({ locale, preselectedProduct }: ContactPageProps) {
  const isAr = locale === "ar";
  const direction = getDirection(locale);
  const t = getTranslation(locale);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    product: preselectedProduct || "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In production, replace with actual API call
    // const response = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });

    setStatus("success");
    setFormData({ name: "", email: "", subject: "", message: "", product: preselectedProduct || "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const selectedProduct = products.find((p) => p.slug === preselectedProduct);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950" dir={direction}>
      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-950 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6 dark:bg-blue-900/30 dark:text-blue-300">
            {isAr ? "نحن هنا للمساعدة" : "We're Here to Help"}
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 dark:text-white mb-6">
            {t.contact.title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 lg:py-16 -mt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Head Office */}
            <Card className="p-6 h-full">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-700 dark:text-blue-300 mb-4">
                  <Building2 className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{t.contact.headOffice}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ContactInfoRow icon={MapPin} label={t.contact.address} value={`${companyInfo.headOffice.street}, ${companyInfo.headOffice.city}, ${companyInfo.headOffice.country}`} locale={locale} />
                <ContactInfoRow icon={Phone} label={t.contact.phone} value={companyInfo.phones[0]} locale={locale} href={`tel:${companyInfo.phones[0]}`} />
                <ContactInfoRow icon={Phone} label={t.contact.phone} value={companyInfo.phones[1]} locale={locale} href={`tel:${companyInfo.phones[1]}`} />
                <ContactInfoRow icon={Mail} label={t.contact.email} value={companyInfo.emails[0]} locale={locale} href={`mailto:${companyInfo.emails[0]}`} />
              </CardContent>
            </Card>

            {/* Factory */}
            <Card className="p-6 h-full">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-700 dark:text-green-300 mb-4">
                  <Factory className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{t.contact.factory}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ContactInfoRow icon={MapPin} label={t.contact.address} value={`${companyInfo.factory.street}, ${companyInfo.factory.city}, ${companyInfo.factory.country}`} locale={locale} />
                <ContactInfoRow icon={Phone} label={t.contact.phone} value={companyInfo.phones[2]} locale={locale} href={`tel:${companyInfo.phones[2]}`} />
                <ContactInfoRow icon={Phone} label={t.contact.phone} value={companyInfo.phones[3]} locale={locale} href={`tel:${companyInfo.phones[3]}`} />
                <ContactInfoRow icon={Printer} label={t.contact.fax} value={companyInfo.phones[4] || "+20 55 3203522"} locale={locale} />
              </CardContent>
            </Card>

            {/* Quick Contact Form */}
            <Card className="p-6 h-full bg-blue-700 dark:bg-blue-800 text-white border-0">
              <CardHeader>
                <CardTitle className="text-xl text-white">{isAr ? "رسالة سريعة" : "Quick Message"}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-blue-100">
                  {isAr
                    ? "أرسل لنا رسالة سريعة وسنرد عليك خلال 24 ساعة"
                    : "Send us a quick message and we'll respond within 24 hours"}
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder={t.contact.form.name}
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder={t.contact.form.email}
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent"
                  />
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent"
                  >
                    <option value="" disabled>{t.contact.form.subject}</option>
                    <option value="quote">{isAr ? "طلب عرض سعر" : "Quote Request"}</option>
                    <option value="technical">{isAr ? "استشارة تقنية" : "Technical Consultation"}</option>
                    <option value="distributor">{isAr ? "تصبح موزعاً" : "Become a Distributor"}</option>
                    <option value="career">{isAr ? "فرص عمل" : "Career Opportunities"}</option>
                    <option value="other">{isAr ? "أخرى" : "Other"}</option>
                  </select>
                  <textarea
                    name="message"
                    placeholder={t.contact.form.message}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent resize-none"
                  />
                  <Button type="submit" className="w-full bg-white text-blue-700 hover:bg-blue-50" disabled={status === "submitting"}>
                    {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                    {status === "submitting" ? (isAr ? "جاري الإرسال..." : "Sending...") : t.contact.form.submit}
                  </Button>
                </form>
                {status === "success" && (
                  <div className="flex items-center gap-2 text-green-300 bg-green-900/30 p-3 rounded-lg">
                    <CheckCircle className="h-5 w-5" />
                    <span>{t.contact.form.success}</span>
                  </div>
                )}
                {status === "error" && (
                  <div className="flex items-center gap-2 text-red-300 bg-red-900/30 p-3 rounded-lg">
                    <AlertCircle className="h-5 w-5" />
                    <span>{errorMessage || t.contact.form.error}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Full Contact Form */}
          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>{isAr ? "أرسل لنا رسالة" : "Send Us a Message"}</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        {t.contact.form.name} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        {t.contact.form.email} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t.contact.form.subject} <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="" disabled>{t.contact.form.subject}</option>
                      <option value="quote">{isAr ? "طلب عرض سعر" : "Quote Request"}</option>
                      <option value="technical">{isAr ? "استشارة تقنية" : "Technical Consultation"}</option>
                      <option value="distributor">{isAr ? "تصبح موزعاً" : "Become a Distributor"}</option>
                      <option value="career">{isAr ? "فرص عمل" : "Career Opportunities"}</option>
                      <option value="other">{isAr ? "أخرى" : "Other"}</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="product" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {isAr ? "المنتج ذي الصلة (اختياري)" : "Related Product (Optional)"}
                    </label>
                    <select
                      id="product"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">{isAr ? "اختر منتج" : "Select a product"}</option>
                      {products.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {isAr ? p.nameAr : p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t.contact.form.message} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
                    />
                  </div>
                  <Button type="submit" className="w-full sm:w-auto" disabled={status === "submitting"}>
                    {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                    {status === "submitting" ? (isAr ? "جاري الإرسال..." : "Sending...") : t.contact.form.submit}
                  </Button>
                </form>

                {status === "success" && (
                  <div className="mt-4 flex items-center gap-2 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/30 p-3 rounded-lg">
                    <CheckCircle className="h-5 w-5" />
                    <span>{t.contact.form.success}</span>
                  </div>
                )}
                {status === "error" && (
                  <div className="mt-4 flex items-center gap-2 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30 p-3 rounded-lg">
                    <AlertCircle className="h-5 w-5" />
                    <span>{errorMessage || t.contact.form.error}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Map */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>{t.contact.map}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="aspect-video w-full">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3444.8523427566797!2d31.74255961477448!3d30.298264913492893!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1457fd9370e7398d%3A0x18f52d0e5406c92b!2sMasria+Center+1%2C+Mohamed+Hafez+St%2C+Cairo+Governorate!5e0!3m2!1sen!2seg!4v1469348171800"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={isAr ? "موقع المكتب الرئيسي" : "Head Office Location"}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { q: isAr ? "ما هي مواعيد العمل؟" : "What are your business hours?", a: isAr ? "من الأحد للخميس، 8 صباحاً - 5 مساءً (توقيت القاهرة)" : "Sunday to Thursday, 8:00 AM - 5:00 PM (Cairo Time)" },
              { q: isAr ? "كم يستغرق الرد على الاستفسارات؟" : "How long does it take to respond to inquiries?", a: isAr ? "نرد عادة خلال 24 ساعة عمل" : "We typically respond within 24 business hours" },
              { q: isAr ? "هل تقدمون شحناً دولياً؟" : "Do you offer international shipping?", a: isAr ? "نعم، نصدر لأكثر من 15 دولة حول العالم" : "Yes, we export to 15+ countries worldwide" },
              { q: isAr ? "ما هو الحد الأدنى للطلب؟" : "What is the minimum order quantity?", a: isAr ? "يعتمد على المنتج، تواصل معنا للتفاصيل" : "Depends on the product, contact us for details" },
              { q: isAr ? "هل تقدمون دعم فني للمشاريع؟" : "Do you provide technical project support?", a: isAr ? "نعم، فريقنا الفني متاح للاستشارات ودعم المشاريع" : "Yes, our technical team is available for consultation and project support" },
              { q: isAr ? "كيف أحصل على كتالوج المنتجات؟" : "How can I get the product catalogue?", a: isAr ? "يمكنك تحميله من صفحة المنتجات أو طلب نسخة مطبوعة" : "Download from products page or request a printed copy" },
            ].map((faq, index) => (
              <Card key={index} className="p-6 hover:shadow-md transition-shadow">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{faq.q}</h3>
                <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-700 dark:bg-blue-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            {isAr ? "مستعد للبدء؟" : "Ready to Get Started?"}
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            {isAr
              ? "فريقنا جاهز لمساعدتك في مشروعك القادم. تواصل معنا اليوم."
              : "Our team is ready to help with your next project. Contact us today."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`tel:${companyInfo.phones[0]}`}
              className="inline-flex items-center px-6 py-3 text-lg font-medium text-blue-700 bg-white rounded-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 ml-2" />
              {companyInfo.phones[0]}
            </a>
            <a
              href={`mailto:${companyInfo.emails[0]}`}
              className="inline-flex items-center px-6 py-3 text-lg font-medium text-white border-2 border-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <Mail className="h-5 w-5 ml-2" />
              {isAr ? "راسلنا" : "Email Us"}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactInfoRow({
  icon: Icon,
  label,
  value,
  locale,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  locale: Locale;
  href?: string;
}) {
  const isAr = locale === "ar";

  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center flex-shrink-0 text-gray-600 dark:text-gray-400">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</p>
        {href ? (
          <a href={href} className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            {value}
          </a>
        ) : (
          <p className="text-gray-900 dark:text-white">{value}</p>
        )}
      </div>
    </div>
  );
}