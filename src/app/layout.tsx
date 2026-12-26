import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFAB from "@/components/layout/WhatsAppFAB";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import MobileStickyCTA from "@/components/layout/MobileStickyCTA";
import { Analytics } from "@vercel/analytics/react";
import { createClient } from "@/lib/supabase/server";
import { SITE_URL } from "@/lib/constants/site";
import { JsonLd, organizationJsonLd } from "@/lib/seo";
import "./globals.css";

// ─────────────────────────────────────────
// Font Definitions
// ─────────────────────────────────────────
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  weight: ["600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
});

// ─────────────────────────────────────────
// SEO Metadata
// ─────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Best JEE & NEET Coaching in Jamshedpur | MIITJEE — Since 2001",
    template: "%s | MIITJEE",
  },
  description:
    "MIITJEE is Jamshedpur's trusted IIT-JEE & NEET coaching institute since 2001. JEE Main, JEE Advanced, NEET & Foundation (Class 7–10) batches at Sakchi, Bistupur, Sundarnagar & Baridih. Book free counselling: 89060 00160.",
  applicationName: "MIITJEE",
  keywords: [
    "best JEE coaching in Jamshedpur",
    "best NEET coaching in Jamshedpur",
    "IIT JEE coaching Jamshedpur",
    "NEET coaching Jamshedpur",
    "JEE NEET coaching institute Jamshedpur",
    "coaching in Sakchi Jamshedpur",
    "foundation coaching Jamshedpur",
    "MIITJEE",
    "MIITJEE Jamshedpur",
    "JEE coaching Ranchi",
  ],
  openGraph: {
    title: "Best JEE & NEET Coaching in Jamshedpur | MIITJEE — Since 2001",
    description:
      "IIT-JEE & NEET coaching in Jamshedpur since 2001. Expert faculty, small batches, regular tests & proven city-topper results. Centres in Sakchi, Bistupur, Sundarnagar, Baridih & Ranchi.",
    url: "/",
    type: "website",
    locale: "en_IN",
    siteName: "MIITJEE",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
};

// ─────────────────────────────────────────
// Root Layout
// ─────────────────────────────────────────
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const { data: announcementData } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "announcement_bar")
    .single();

  const announcementText = announcementData?.value;

  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <JsonLd data={organizationJsonLd()} />
        {announcementText && <AnnouncementBar text={announcementText} />}
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyCTA />
        <WhatsAppFAB />
        <Analytics />
      </body>
    </html>
  );
}
