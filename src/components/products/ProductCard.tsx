import Link from "next/link";
import { Star, Wrench } from "lucide-react";
import { buildWhatsAppUrl, buildProductWhatsAppMessage, truncate } from "@/lib/utils";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import ImageKitImage from "@/components/ui/ImageKitImage";
import type { ProductLean, SiteSettingsLean, CategoryLean } from "@/types";

interface ProductCardProps {
  product: ProductLean;
  settings: SiteSettingsLean | null;
}

export default function ProductCard({ product, settings }: ProductCardProps) {
  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];
  const category = product.category as CategoryLean;

  const whatsappMessage = settings
    ? buildProductWhatsAppMessage(product.title, settings.whatsappDefaultMessage)
    : `Hello! I'd like to enquire about: ${product.title}`;
  const whatsappUrl = settings
    ? buildWhatsAppUrl(settings.whatsappNumber, whatsappMessage)
    : "#";

  return (
    <article className="group card-base card-hover">
      {/* Image */}
      <Link href={`/products/${product.slug}`} className="block relative aspect-[4/3] bg-stone-100 overflow-hidden">
        {primaryImage ? (
          <ImageKitImage
            src={primaryImage.url}
            alt={primaryImage.alt || product.title}
            fill
            objectFit="cover"
            transforms={{ width: 600, height: 450, quality: 80, crop: "maintain_ratio" }}
            className="transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl opacity-30">📦</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {product.isFeatured && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-medium border border-amber-200">
              <Star size={10} />
              Featured
            </span>
          )}
          {product.isCustomItem && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-200">
              <Wrench size={10} />
              Custom
            </span>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        {/* Category */}
        {category && typeof category === "object" && (
          <Link
            href={`/categories/${category.slug}`}
            className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-charcoal mb-2 transition-colors"
          >
            <span className="w-3.5 h-3.5 flex items-center justify-center overflow-hidden rounded-sm shrink-0">
              {category.image?.url ? (
                <img
                  src={category.image.url}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                category.icon || "📦"
              )}
            </span>
            {category.name}
          </Link>
        )}

        {/* Title */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-serif font-medium text-charcoal text-lg leading-snug mb-2 group-hover:text-warm-accent transition-colors line-clamp-2">
            {product.title}
          </h3>
        </Link>

        {/* Description */}
        {product.shortDescription && (
          <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">
            {truncate(product.shortDescription, 100)}
          </p>
        )}

        {/* CTA */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-medium py-2.5 px-4 rounded-xl transition-all duration-200 active:scale-[0.98]"
        >
          <WhatsAppIcon size={15} />
          Enquire via WhatsApp
        </a>
      </div>
    </article>
  );
}
