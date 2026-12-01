import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, DM_Mono } from "next/font/google";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Preloader } from "@/components/Preloader";
import "lenis/dist/lenis.css";
import "./globals.css";
import OjdznCredit from "../components/OjdznCredit";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin", "latin-ext"], axes: ["wdth", "opsz"], display: "swap" });
const sans = Instrument_Sans({ variable: "--font-sans", subsets: ["latin", "latin-ext"], axes: ["wdth"], display: "swap" });
const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin", "latin-ext"], weight: ["400", "500"], display: "swap" });

const title = `${site.name} | Contemporary Painter, Lagos`;
const description =
  "Ebuka P. Agudiegwu is a self-taught painter in Lagos, Nigeria, painting ordinary moments and the thresholds between what was and what's next. Originals and commissions; ships worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  keywords: ["Ebuka Agudiegwu", "agu_diegwu", "Nigerian painter", "Lagos artist", "contemporary African painting", "acrylic on canvas", "figurative painting", "art commission"],
  authors: [{ name: site.name }],
  openGraph: { title, description, url: site.url, siteName: site.name, type: "website", locale: "en_NG" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#13111c" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: "Ebuka Pascal Agudiegwu",
  jobTitle: "Contemporary Painter",
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  email: site.email,
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <Preloader />
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <OjdznCredit from="ebukaagudiegwu" />
      </body>
    </html>
  );
}
