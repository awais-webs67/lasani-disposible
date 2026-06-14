import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { getSiteSettings } from "@/app/actions/settings";
import { buildWhatsAppUrl } from "@/lib/utils";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Lasani Disposables for product enquiries and bulk orders.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const whatsappUrl = settings
    ? buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappDefaultMessage)
    : "#";

  return (
    <div className="pt-24 pb-20">
      <div className="container-site">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-warm-accent text-sm font-medium tracking-wide uppercase mb-3">
            Get in Touch
          </p>
          <h1 className="heading-display text-4xl sm:text-5xl text-charcoal mb-4">
            We&apos;d love to hear from you
          </h1>
          <p className="text-stone-500 text-lg max-w-xl mx-auto">
            The fastest way to reach us is WhatsApp. We typically respond within an hour.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-4">
            {/* WhatsApp - Primary */}
            {settings?.whatsappNumber && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-5 bg-[#25D366]/10 border border-[#25D366]/20 rounded-2xl hover:bg-[#25D366]/15 transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#25D366] flex items-center justify-center shrink-0">
                  <WhatsAppIcon size={18} className="text-white" />
                </div>
                <div>
                  <div className="font-semibold text-charcoal text-sm">WhatsApp (Preferred)</div>
                  <div className="text-stone-600 text-sm mt-0.5">{settings.whatsappNumber}</div>
                  <div className="text-[#25D366] text-xs mt-1 font-medium">Chat now →</div>
                </div>
              </a>
            )}

            {/* Phone */}
            {settings?.phone && (
              <a
                href={`tel:${settings.phone}`}
                className="flex items-start gap-4 p-5 bg-white border border-stone-100 rounded-2xl hover:border-stone-200 transition-colors shadow-warm"
              >
                <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-charcoal-muted" />
                </div>
                <div>
                  <div className="font-semibold text-charcoal text-sm">Phone</div>
                  <div className="text-stone-600 text-sm mt-0.5">{settings.phone}</div>
                </div>
              </a>
            )}

            {/* Email */}
            {settings?.email && (
              <a
                href={`mailto:${settings.email}`}
                className="flex items-start gap-4 p-5 bg-white border border-stone-100 rounded-2xl hover:border-stone-200 transition-colors shadow-warm"
              >
                <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-charcoal-muted" />
                </div>
                <div>
                  <div className="font-semibold text-charcoal text-sm">Email</div>
                  <div className="text-stone-600 text-sm mt-0.5">{settings.email}</div>
                </div>
              </a>
            )}

            {/* Address */}
            {settings?.address && (
              <div className="flex items-start gap-4 p-5 bg-white border border-stone-100 rounded-2xl shadow-warm">
                <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-charcoal-muted" />
                </div>
                <div>
                  <div className="font-semibold text-charcoal text-sm">Address</div>
                  <div className="text-stone-600 text-sm mt-0.5 leading-relaxed">{settings.address}</div>
                </div>
              </div>
            )}

            {/* Hours */}
            <div className="flex items-start gap-4 p-5 bg-white border border-stone-100 rounded-2xl shadow-warm">
              <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center shrink-0">
                <Clock size={18} className="text-charcoal-muted" />
              </div>
              <div>
                <div className="font-semibold text-charcoal text-sm">Business Hours</div>
                <div className="text-stone-600 text-sm mt-0.5 space-y-0.5">
                  <div>Mon – Sat: 9:00 AM – 7:00 PM</div>
                  <div>Sunday: By appointment</div>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp CTA Card */}
          <div className="lg:col-span-3">
            <div className="bg-charcoal rounded-3xl p-8 h-full flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#25D366] flex items-center justify-center mb-6">
                  <WhatsAppIcon size={26} className="text-white" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-ivory-50 mb-3 leading-snug">
                  The fastest way to reach us
                </h2>
                <p className="text-stone-400 leading-relaxed mb-6">
                  Message us on WhatsApp with your product inquiry, quantity needed, and delivery
                  location. We&apos;ll respond with a custom quote quickly — usually within an hour.
                </p>

                <ul className="space-y-2.5 mb-8">
                  {[
                    "Bulk order pricing",
                    "Product availability",
                    "Custom branding inquiries",
                    "Delivery arrangements",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-stone-300 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#25D366] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-medium py-4 px-6 rounded-xl transition-all duration-200 text-base"
              >
                <WhatsAppIcon size={19} />
                Open WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
