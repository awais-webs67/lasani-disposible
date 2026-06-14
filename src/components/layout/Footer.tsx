import Link from "next/link";
import { Mail, MapPin, Phone, Instagram, Facebook, Youtube } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { SiteSettingsLean } from "@/types";

interface FooterProps {
  settings: SiteSettingsLean | null;
}

const defaultLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer({ settings }: FooterProps) {
  const whatsappUrl = settings
    ? buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappDefaultMessage)
    : "#";

  const footerLinks =
    settings?.footerLinks && settings.footerLinks.length > 0
      ? settings.footerLinks
      : defaultLinks;

  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-stone-300">
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-ivory-200 flex items-center justify-center">
                <span className="text-charcoal text-sm font-bold font-serif">L</span>
              </div>
              <span className="font-serif font-semibold text-ivory-100 text-xl">
                {settings?.websiteName || "Lasani Disposables"}
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-sm mb-6">
              Premium quality disposable products for every occasion. Cups, plates, glasses,
              cutlery, and food packaging — crafted for convenience without compromise.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200"
            >
              <WhatsAppIcon size={15} />
              Chat for Bulk Orders
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-ivory-200 font-medium mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-stone-400 hover:text-ivory-200 text-sm transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-ivory-200 font-medium mb-4">Get in Touch</h3>
            <ul className="space-y-3">

              {settings?.phone && (
                <li>
                  <a
                    href={`tel:${settings.phone}`}
                    className="flex items-start gap-2.5 text-stone-400 hover:text-ivory-200 text-sm transition-colors"
                  >
                    <Phone size={15} className="mt-0.5 shrink-0" />
                    {settings.phone}
                  </a>
                </li>
              )}
              {settings?.email && (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-start gap-2.5 text-stone-400 hover:text-ivory-200 text-sm transition-colors"
                  >
                    <Mail size={15} className="mt-0.5 shrink-0" />
                    {settings.email}
                  </a>
                </li>
              )}
              {settings?.address && (
                <li className="flex items-start gap-2.5 text-stone-400 text-sm">
                  <MapPin size={15} className="mt-0.5 shrink-0" />
                  <span>{settings.address}</span>
                </li>
              )}
            </ul>

            {/* Social Links */}
            {settings?.socialLinks && (
              <div className="flex gap-3 mt-5">
                {settings.socialLinks.instagram && (
                  <a
                    href={settings.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 flex items-center justify-center transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram size={15} className="text-stone-300" />
                  </a>
                )}
                {settings.socialLinks.facebook && (
                  <a
                    href={settings.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 flex items-center justify-center transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook size={15} className="text-stone-300" />
                  </a>
                )}
                {settings.socialLinks.youtube && (
                  <a
                    href={settings.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-stone-800 hover:bg-stone-700 flex items-center justify-center transition-colors"
                    aria-label="YouTube"
                  >
                    <Youtube size={15} className="text-stone-300" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stone-800">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-stone-500 text-xs">
            © {year} {settings?.websiteName || "Lasani Disposables"}. All rights reserved.
          </p>
          <p className="text-stone-600 text-xs">
            Contact us for quotations and bulk orders
          </p>
        </div>
      </div>
    </footer>
  );
}
