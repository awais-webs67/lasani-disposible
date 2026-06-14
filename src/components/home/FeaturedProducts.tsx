import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import type { ProductLean, SiteSettingsLean } from "@/types";

interface FeaturedProductsProps {
  products: ProductLean[];
  settings: SiteSettingsLean | null;
}

export default function FeaturedProducts({ products, settings }: FeaturedProductsProps) {
  if (!products.length) return null;

  return (
    <section className="section-padding bg-stone-50">
      <div className="container-site">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-warm-accent text-sm font-medium tracking-wide uppercase mb-2">
              Handpicked
            </p>
            <h2 className="heading-display text-3xl sm:text-4xl text-charcoal">
              Featured Products
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden sm:inline-flex items-center gap-2 text-sm text-stone-500 hover:text-charcoal transition-colors font-medium group"
          >
            See all
            <ArrowRight
              size={14}
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Grid on desktop, horizontal scroll/swiper on mobile */}
        <div className="flex overflow-x-auto pb-4 gap-6 snap-x snap-mandatory scrollbar-none sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:pb-0 sm:overflow-visible">
          {products.map((product) => (
            <div
              key={product._id as string}
              className="min-w-[270px] max-w-[300px] flex-shrink-0 snap-start sm:min-w-0 sm:max-w-none sm:flex-shrink"
            >
              <ProductCard
                product={product}
                settings={settings}
              />
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="flex justify-center mt-8 sm:hidden">
          <Link href="/products" className="btn-outline text-sm">
            See All Products
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
