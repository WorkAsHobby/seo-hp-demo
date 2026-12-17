import type { Metadata } from "next";
import { SITE_NAME, siteUrl } from "./constants";

export function renewalMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const url = siteUrl(path);
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url,
      images: [
        {
          url: siteUrl("/images/renewal/possibility-loop.webp"),
          width: 1536,
          height: 1024,
          alt: "WorkAsHobby — AIを、事業の成果へ。",
        },
      ],
    },
  };
}
