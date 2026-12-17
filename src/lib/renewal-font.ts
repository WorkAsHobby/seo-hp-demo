import { Noto_Serif_JP } from "next/font/google";

export const renewalFont = Noto_Serif_JP({
  variable: "--font-preview-serif-jp",
  weight: "500",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});
