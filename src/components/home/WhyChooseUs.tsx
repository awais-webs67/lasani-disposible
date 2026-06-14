import { ShieldCheck, Truck, Package, MessageCircle } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Premium Quality",
    description:
      "Every product meets strict quality standards. Durable, food-safe materials for peace of mind.",
  },
  {
    icon: Package,
    title: "Extensive Range",
    description:
      "From cups and glasses to full food packaging — a complete solution for every need.",
  },
  {
    icon: Truck,
    title: "Bulk Friendly",
    description:
      "Competitive rates for large orders. Perfect for restaurants, events, and businesses.",
  },
  {
    icon: MessageCircle,
    title: "Custom Orders",
    description:
      "Need branded or custom products? Chat with us and we'll create exactly what you need.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-ivory-50">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <p className="text-warm-accent text-sm font-medium tracking-wide uppercase mb-3">
              Why Us
            </p>
            <h2 className="heading-display text-3xl sm:text-4xl text-charcoal mb-4 leading-snug">
              Quality you can count on,{" "}
              <span className="italic text-charcoal-muted">every single time</span>
            </h2>
            <p className="text-stone-500 leading-relaxed mb-8">
              We supply businesses, event planners, caterers, and households with reliable
              disposable products at competitive prices. No middlemen — direct to you.
            </p>
            <div className="space-y-4">
              {features.slice(0, 2).map((f) => (
                <div key={f.title} className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-stone-100 flex items-center justify-center shrink-0">
                    <f.icon size={17} className="text-charcoal-muted" />
                  </div>
                  <div>
                    <div className="font-semibold text-charcoal text-sm">{f.title}</div>
                    <div className="text-stone-500 text-sm mt-0.5 leading-relaxed">
                      {f.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Feature Cards (Grid on desktop, horizontal scroll/swiper on mobile) */}
          <div className="flex overflow-x-auto pb-4 gap-4 snap-x snap-mandatory scrollbar-none sm:grid sm:grid-cols-2 sm:pb-0 sm:overflow-visible w-full">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-5 border border-stone-100 shadow-warm min-w-[200px] max-w-[220px] flex-shrink-0 snap-start sm:min-w-0 sm:max-w-none sm:flex-shrink"
              >
                <div className="w-10 h-10 rounded-xl bg-ivory-100 flex items-center justify-center mb-3">
                  <f.icon size={19} className="text-warm-accent" />
                </div>
                <h3 className="font-semibold text-charcoal text-sm mb-1.5">{f.title}</h3>
                <p className="text-stone-500 text-xs leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
