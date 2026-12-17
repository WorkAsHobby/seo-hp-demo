import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Outfit } from "next/font/google";
import "./globals.css";
import { getBrandTokenCssText, getSiteSpec } from "@/lib/site-spec";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121213",
};

export function generateMetadata(): Metadata {
  const spec = getSiteSpec();
  return {
    metadataBase: new URL(spec.seo_aio.canonical_base_url),
    title: {
      default: spec.seo_aio.top_seo_meta.title,
      template: `%s`,
    },
    description: spec.seo_aio.top_seo_meta.description,
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const tokenCss = getBrandTokenCssText();

  return (
    <html lang="ja" className={`${notoSansJp.variable} ${outfit.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: tokenCss }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
