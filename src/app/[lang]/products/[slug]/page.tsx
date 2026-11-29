import { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { ProductDetail } from "@/components/products/ProductDetail";
import { Locale } from "@/lib/i18n";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
    lang: "en",
  })).concat(
    products.map((product) => ({
      slug: product.slug,
      lang: "ar",
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const isAr = locale === "ar";

  return {
    title: isAr ? product.nameAr : product.name,
    description: isAr ? product.shortDescriptionAr : product.shortDescription,
    openGraph: {
      title: isAr ? product.nameAr : product.name,
      description: isAr ? product.shortDescriptionAr : product.shortDescription,
      images: [product.image],
      type: "website",
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { lang, slug } = await params;
  const locale = lang as Locale;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} locale={locale} />;
}