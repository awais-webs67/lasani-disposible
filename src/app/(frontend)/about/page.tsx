import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Package, Truck, Users } from "lucide-react";
import { getSiteSettings } from "@/app/actions/settings";
import { buildWhatsAppUrl } from "@/lib/utils";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Lasani Disposables — your trusted source for premium disposable products.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Uncompromising Quality",
    description:
      "Every product is carefully sourced to meet food safety standards. We never compromise on material quality.",
  },
  {
    icon: Package,
    title: "Wide Product Range",
    description:
      "From delicate disposable glassware to heavy-duty food packaging — we have everything in one place.",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    description:
      "Consistent stock levels and fast turnaround for bulk orders. Your operations never have to stop.",
  },
  {
    icon: Users,
    title: "Customer-First Approach",
    description:
      "We treat every client as a partner. Custom orders, flexible quantities, and direct support via WhatsApp.",
  },
];

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const whatsappUrl = settings
    ? buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappDefaultMessage)
    : "#";

  return (
    <div className="pt-24 pb-20">
      {/* Hero */}
      <div className="bg-charcoal py-20 mb-20">
        <div className="container-site text-center">
          <p className="text-warm-accent text-sm font-medium tracking-wide uppercase mb-3">
            Our Story
          </p>
          <h1 className="heading-display text-4xl sm:text-5xl text-ivory-50 mb-5 max-w-2xl mx-auto">
            Built on Trust, Quality & Service
          </h1>
          <p className="text-stone-400 text-lg max-w-xl mx-auto leading-relaxed">
            Lasani Disposables was founded with a single goal: to provide businesses and
            households with premium disposable products at fair prices.
          </p>
        </div>
      </div>

      <div className="container-site">
        {/* Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <p className="text-warm-accent text-sm font-medium tracking-wide uppercase mb-3">
              Our Mission
            </p>
            <h2 className="heading-display text-3xl text-charcoal mb-5 leading-snug">
              Making quality disposables accessible to everyone
            </h2>
            <p className="text-stone-500 leading-relaxed mb-4">
              We started as a small supplier focused on the local market, and have grown into a
              trusted name for restaurants, caterers, event planners, retail shops, and households
              across the region.
            </p>
            <p className="text-stone-500 leading-relaxed mb-8">
              Our philosophy is simple: source great products, keep prices honest, and always be
              available when our customers need us. No complicated processes — just WhatsApp us and
              we handle the rest.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-medium px-6 py-3 rounded-xl transition-all duration-200"
            >
              <WhatsAppIcon size={16} />
              Get in Touch
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { number: "500+", label: "Products in Stock" },
              { number: "1000+", label: "Happy Clients" },
              { number: "5+", label: "Years of Experience" },
              { number: "Fast", label: "Bulk Delivery" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 text-center border border-stone-100 shadow-warm"
              >
                <div className="font-serif text-3xl font-semibold text-charcoal mb-1">
                  {stat.number}
                </div>
                <div className="text-stone-500 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <p className="text-warm-accent text-sm font-medium tracking-wide uppercase mb-2">
              What We Stand For
            </p>
            <h2 className="heading-display text-3xl text-charcoal">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-6 border border-stone-100 shadow-warm"
              >
                <div className="w-11 h-11 rounded-xl bg-ivory-100 flex items-center justify-center mb-4">
                  <v.icon size={20} className="text-warm-accent" />
                </div>
                <h3 className="font-semibold text-charcoal mb-2">{v.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-stone-50 rounded-3xl p-10 text-center border border-stone-100">
          <h2 className="heading-display text-2xl sm:text-3xl text-charcoal mb-3">
            Ready to work with us?
          </h2>
          <p className="text-stone-500 mb-6 max-w-md mx-auto">
            Reach out via WhatsApp for a custom quote on any product or bulk order.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-medium px-6 py-3 rounded-xl transition-all duration-200"
            >
              <WhatsAppIcon size={16} />
              Chat on WhatsApp
            </a>
            <Link href="/products" className="btn-outline">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
