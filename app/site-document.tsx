import type { Metadata } from "next";
import { Manrope, Roboto_Condensed } from "next/font/google";
import { getImageProps } from "next/image";
import { GoogleAnalytics } from "./components/GoogleAnalytics";
import "./globals.css";

const display = Roboto_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const icon = "/media/tennect-icon.png";
const { props: tabIcon } = getImageProps({ src: icon, alt: "", width: 44, height: 44 });

export const sharedMetadata: Metadata = {
  applicationName: "Tennect",
  verification: {
    google: "eJqjKabTaWM86Yxox6e4ESwrjEkFfp5SHjeEYBsU-88",
  },
  icons: {
    icon: tabIcon.src,
    apple: icon,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export function SiteDocument({
  children,
  lang,
}: Readonly<{ children: React.ReactNode; lang: string }>) {
  return (
    <html lang={lang}>
      <body className={`${display.variable} ${body.variable}`}>
        {children}
        <GoogleAnalytics lang={lang} />
      </body>
    </html>
  );
}
