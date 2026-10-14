import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alphaflask.com"),
  title: {
    default: "AlphaFlask — Startup Execution Partner",
    template: "%s | AlphaFlask",
  },
  description:
    "AlphaFlask helps ambitious founders validate, build, launch and grow digital products, brands and businesses through one accountable team.",
  keywords: [
    "Startup Execution Partner",
    "Product Design Studio",
    "Next.js Development",
    "SaaS Architecture",
    "Brand Strategy",
    "MVP Validation",
    "Fullstack Engineering",
  ],
  authors: [{ name: "AlphaFlask Execution Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://alphaflask.com",
    siteName: "AlphaFlask",
    title: "AlphaFlask — Startup Execution Partner for What's Next",
    description:
      "We help ambitious founders turn ideas into validated products, credible brands, and scalable digital businesses.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: "AlphaFlask Product Execution Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaFlask — Startup Execution Partner for What's Next",
    description:
      "Strategy, Product Design, Fullstack Engineering, Brand, and Growth under one accountable team.",
    creator: "@alphaflask",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} font-sans scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal antialiased selection:bg-forest selection:text-ivory">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
