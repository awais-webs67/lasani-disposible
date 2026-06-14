import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Lasani Disposables",
    default: "Lasani Disposables — Premium Disposable Products",
  },
  description:
    "Quality disposable cups, plates, glasses, cutlery, and food packaging. Contact us via WhatsApp for bulk orders and custom products.",
  keywords: [
    "disposable products",
    "disposable cups",
    "disposable plates",
    "disposable glasses",
    "food packaging",
    "disposable cutlery",
    "bulk disposables",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Lasani Disposables",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1C1917",
              color: "#FAFAF7",
              borderRadius: "12px",
              fontSize: "14px",
              fontFamily: "var(--font-inter)",
            },
            success: {
              iconTheme: { primary: "#25D366", secondary: "#1C1917" },
            },
            error: {
              iconTheme: { primary: "#EF4444", secondary: "#FAFAF7" },
            },
          }}
        />
      </body>
    </html>
  );
}
