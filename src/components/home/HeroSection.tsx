import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteSettingsLean } from "@/types";

interface HeroSectionProps {
  settings: SiteSettingsLean | null;
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const whatsappUrl = settings
    ? buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappDefaultMessage)
    : "#";

  const heroTitle = settings?.heroTitle || "Premium Disposable Products";
  const heroSubtitle =
    settings?.heroSubtitle ||
    "Discover our curated range of quality disposables — from elegant glasses to robust food packaging. Contact us for bulk pricing.";

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-charcoal">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #FAFAF7 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Background image overlay */}
      {settings?.heroImage?.url && (
        <div className="absolute inset-0">
          <img
            src={settings.heroImage.url}
            alt="Hero background"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/65 to-charcoal/30" />
        </div>
      )}

      {/* Decorative warm glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-warm-accent/5 blur-3xl pointer-events-none" />

      <div className="container-site relative z-10 py-32">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-stone-700 bg-stone-800/50 text-stone-400 text-xs font-medium mb-6 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-warm-accent animate-pulse" />
            Wholesale &amp; Retail Available
          </div>

          {/* Heading */}
          <h1 className="heading-display text-5xl sm:text-6xl lg:text-7xl text-ivory-50 mb-6 leading-[1.05]">
            {heroTitle.includes(" ") ? (
              <>
                {heroTitle.split(" ").slice(0, Math.ceil(heroTitle.split(" ").length / 2)).join(" ")}{" "}
                <span className="text-warm-accent-light italic font-serif">
                  {heroTitle.split(" ").slice(Math.ceil(heroTitle.split(" ").length / 2)).join(" ")}
                </span>
              </>
            ) : (
              heroTitle
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-stone-300 text-lg leading-relaxed max-w-2xl mb-10">
            {heroSubtitle}
          </p>

          {/* Actions */}
          <div className="flex flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-medium px-4 py-3 sm:px-6 sm:py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-green-900/20 active:scale-[0.98] text-sm sm:text-base whitespace-nowrap"
            >
              <WhatsAppIcon size={18} />
              Get a Quote
            </a>
            <Link
              href="/products"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-ivory-100 font-medium px-4 py-3 sm:px-6 sm:py-3.5 rounded-xl transition-all duration-200 backdrop-blur-sm active:scale-[0.98] text-sm sm:text-base whitespace-nowrap"
            >
              Browse Products
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 sm:flex sm:flex-wrap sm:items-center sm:gap-10 mt-12 pt-10 border-t border-stone-800">
            {[
              { value: "500+", label: "Products Available" },
              { value: "1000+", label: "Happy Clients" },
              { value: "Fast", label: "Bulk Delivery" },
              { value: "Custom", label: "Orders Welcome" },
            ].map((item) => (
              <div key={item.label} className="text-left sm:text-center">
                <div className="font-serif text-2xl font-semibold text-ivory-200">{item.value}</div>
                <div className="text-stone-500 text-xs mt-0.5">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-ivory-50 to-transparent" />
    </section>
  );
}
