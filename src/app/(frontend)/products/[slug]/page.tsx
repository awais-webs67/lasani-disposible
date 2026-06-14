export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Star, Wrench, Tag } from "lucide-react";
import { getProductBySlug, getRelatedProducts } from "@/app/actions/products";
import { getSiteSettings } from "@/app/actions/settings";
import ImageKitImage from "@/components/ui/ImageKitImage";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import ProductCard from "@/components/products/ProductCard";
import ProductImageGallery from "@/components/products/ProductImageGallery";
import Badge from "@/components/ui/Badge";
import { buildProductWhatsAppMessage } from "@/lib/utils";
import type { CategoryLean } from "@/types";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  const image = product.images.find((i) => i.isPrimary) || product.images[0];
  return {
    title: product.title,
    description: product.shortDescription || product.description.slice(0, 160),
    openGraph: image ? { images: [{ url: image.url }] } : undefined,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [product, settings] = await Promise.all([
    getProductBySlug(slug),
    getSiteSettings(),
  ]);

  if (!product) notFound();

  const category = product.category as CategoryLean;
  const relatedProducts = await getRelatedProducts(
    product._id as string,
    typeof category === "object" ? (category._id as string) : (category as string),
    4
  );

  const whatsappMessage = buildProductWhatsAppMessage(
    product.title,
    settings?.whatsappDefaultMessage || "Hello! I'd like to enquire about a product."
  );
  const whatsappNumber = settings?.whatsappNumber || "";

  return (
    <div className="pt-24 pb-20">
      <div className="container-site">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-stone-500 mb-8">
          <Link href="/" className="hover:text-charcoal transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-charcoal transition-colors">Products</Link>
          {category && typeof category === "object" && (
            <>
              <span>/</span>
              <Link
                href={`/categories/${category.slug}`}
                className="hover:text-charcoal transition-colors"
              >
                {category.name}
              </Link>
            </>
          )}
          <span>/</span>
          <span className="text-charcoal font-medium truncate max-w-[200px]">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <ProductImageGallery images={product.images} title={product.title} />

          {/* Product Info */}
          <div>
            {/* Category & badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {category && typeof category === "object" && (
                <Link
                  href={`/categories/${category.slug}`}
                  className="badge-category hover:bg-stone-200 transition-colors"
                >
                  <span>{category.icon}</span>
                  {category.name}
                </Link>
              )}
              {product.isFeatured && (
                <Badge variant="warning">
                  <Star size={10} />
                  Featured
                </Badge>
              )}
              {product.isCustomItem && (
                <Badge variant="info">
                  <Wrench size={10} />
                  Custom Available
                </Badge>
              )}
            </div>

            {/* Title */}
            <h1 className="heading-display text-3xl sm:text-4xl text-charcoal mb-4 leading-snug">
              {product.title}
            </h1>

            {/* Short description */}
            {product.shortDescription && (
              <p className="text-stone-500 text-base leading-relaxed mb-6 border-l-2 border-stone-200 pl-4">
                {product.shortDescription}
              </p>
            )}

            {/* WhatsApp CTA */}
            <div className="bg-stone-50 rounded-2xl p-5 mb-6 border border-stone-100">
              <p className="text-sm text-stone-500 mb-3">
                Interested? Contact us on WhatsApp for pricing and availability.
              </p>
              <WhatsAppButton
                number={whatsappNumber}
                message={whatsappMessage}
                label="Enquire on WhatsApp"
                size="lg"
                className="w-full"
              />
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <Tag size={13} className="text-stone-400" />
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        {product.description && (
          <div className="mb-16 max-w-3xl">
            <h2 className="font-serif text-2xl text-charcoal mb-4">Description</h2>
            <div className="prose prose-stone max-w-none text-stone-600 leading-relaxed">
              {product.description.split("\n").map((para, i) => (
                <p key={i} className="mb-3 last:mb-0">
                  {para}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="flex items-end justify-between mb-6">
              <h2 className="font-serif text-2xl text-charcoal">Related Products</h2>
              {category && typeof category === "object" && (
                <Link
                  href={`/categories/${category.slug}`}
                  className="text-sm text-stone-500 hover:text-charcoal transition-colors flex items-center gap-1"
                >
                  View all in {category.name}
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p._id as string} product={p} settings={settings} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
