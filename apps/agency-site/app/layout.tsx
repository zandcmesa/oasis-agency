import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/blocks/Header";
import { Footer } from "@/components/blocks/Footer";
import { ViewTransitions } from "@/components/ui/ViewTransitions";
import { motionInitScript } from "@/lib/motionInit";
import { analytics, footerLinks, homeDescription, homeTitle, legalLinks, productLinks, siteDomain, social } from "@/content/site";
import { ogImage } from "@/lib/meta";

const interTight = localFont({
  src: "./fonts/inter-tight-latin-variable.woff2",
  weight: "400 700",
  variable: "--font-inter-tight",
  display: "swap",
  adjustFontFallback: "Arial",
});

const hermione = localFont({
  src: "./fonts/hermione.woff2",
  weight: "400",
  variable: "--font-hermione",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${siteDomain}`),
  title: homeTitle,
  description: homeDescription,
  openGraph: {
    title: "Oasis Creative Studios",
    description: homeDescription,
    siteName: "Oasis Creative Studios",
    type: "website",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", images: [ogImage] },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${interTight.variable} ${hermione.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionInitScript }} />
      </head>
      <body className="font-sans">
        <a href="#main" className="skip-link">Skip to main content</a>
        <ViewTransitions />
        <Header />
        <main id="main">{children}</main>
        <Footer links={footerLinks} products={productLinks}social={social} legal={legalLinks} />
        {process.env.NODE_ENV === "production" && (
          <Script src="https://cloud.umami.is/script.js" data-website-id={analytics.websiteId} data-domains={analytics.domains} strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
