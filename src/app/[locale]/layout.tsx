import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Manrope, Fraunces } from "next/font/google";
import "../globals.css";
const sans = Manrope({ subsets: ["latin", "latin-ext"], variable: "--f-sans" });
const serif = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--f-serif",
  style: ["normal", "italic"],
});
const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
export const generateStaticParams = () => [{ locale: "sq" }, { locale: "en" }];
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "MIGROS Real Estate — Prishtinë",
    description:
      locale === "sq"
        ? "Prona në Prishtinë dhe Kosovë."
        : "Properties in Pristina and Kosovo.",
    alternates: {
      canonical: `${BASE}/${locale}`,
      languages: { sq: `${BASE}/sq`, en: `${BASE}/en` },
    },
    openGraph: { title: "MIGROS Real Estate", locale },
  };
}
export default async function L({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const ld = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "MIGROS Real Estate",
    areaServed: "Pristina, Kosovo",
    telephone: ["+383 45 474 404", "+383 44 170 165"],
    sameAs: [
      "https://www.facebook.com/MIGROSRealEstate/",
      "https://www.instagram.com/migros_company/",
    ],
  };
  return (
    <html lang={locale} className={`${sans.variable} ${serif.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      </body>
    </html>
  );
}
