import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { site } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Preloader } from "@/components/Preloader";
import "lenis/dist/lenis.css";
import "./globals.css";
import OjdznCredit from "../components/OjdznCredit";

const sans = Inter({ variable: "--font-sans", subsets: ["latin", "latin-ext", "vietnamese"], display: "swap" });
const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext", "vietnamese"],
  style: ["normal", "italic"],
  display: "swap",
});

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

export const viewport: Viewport = { themeColor: "#e9ede6" };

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
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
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
