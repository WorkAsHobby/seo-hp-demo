import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import {
  getBrandTokenCssText,
  getSiteSpec,
  isProductionMode,
} from "@/lib/site-spec";

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export function generateViewport(): Viewport {
  const spec = getSiteSpec();
  return {
    width: "device-width",
    initialScale: 1,
    themeColor: spec.brand_tokens.colors.primary,
  };
}

export function generateMetadata(): Metadata {
  const spec = getSiteSpec();
  const indexable = isProductionMode();
  return {
    metadataBase: new URL(spec.seo_aio.canonical_base_url),
    title: {
      default: spec.seo_aio.top_seo_meta.title,
      template: `%s`,
    },
    description: spec.seo_aio.top_seo_meta.description,
    robots: {
      index: indexable,
      follow: indexable,
      googleBot: {
        index: indexable,
        follow: indexable,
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
    <html lang="ja" className={`${notoSansJp.variable} ${inter.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: tokenCss }} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
