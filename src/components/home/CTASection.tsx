import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteSettingsLean } from "@/types";

interface CTASectionProps {
  settings: SiteSettingsLean | null;
}

export default function CTASection({ settings }: CTASectionProps) {
  const whatsappUrl = settings
    ? buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappDefaultMessage)
    : "#";

  return (
    <section className="section-padding bg-charcoal relative overflow-hidden">
      {/* Background dots */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #FAFAF7 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />
      {/* Warm glow */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-warm-accent/8 blur-3xl pointer-events-none" />

      <div className="container-site relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-warm-accent-light text-sm font-medium tracking-wide uppercase mb-4">
            Ready to Order?
          </p>
          <h2 className="heading-display text-3xl sm:text-5xl text-ivory-50 mb-5 leading-tight">
            Get the best price <span className="italic text-ivory-300">for your order</span>
          </h2>
          <p className="text-stone-400 text-base leading-relaxed mb-8 max-w-lg mx-auto">
            Message us on WhatsApp with your requirements and we&apos;ll send a custom quote
            within hours. Bulk orders always welcome.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-medium px-8 py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-green-900/20 active:scale-[0.98]"
            >
              <WhatsAppIcon size={18} />
              Chat on WhatsApp
            </a>
            <Link
              href="/products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/15 border border-white/20 text-ivory-200 font-medium px-8 py-3.5 rounded-xl transition-all duration-200 backdrop-blur-sm active:scale-[0.98]"
            >
              Browse Products
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
