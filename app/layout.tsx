import type { Metadata } from "next";
import { headers } from "next/headers";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({ variable: "--font-sans", subsets: ["latin"] });
const display = Playfair_Display({ variable: "--font-display", subsets: ["latin"], style: ["normal", "italic"] });

export async function generateMetadata(): Promise<Metadata> {
  const incomingHeaders = await headers();
  const host = incomingHeaders.get("x-forwarded-host") ?? incomingHeaders.get("host") ?? "localhost:3000";
  const protocol = incomingHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const socialImage = `${protocol}://${host}/og.png`;

  return {
    title: "L’Amour Flowers | Luxury Florist in Ahmedabad",
    description: "Hand-tied designer bouquets and joyful floral arrangements, handcrafted in Ahmedabad. Pre-orders and doorstep delivery.",
    openGraph: {
      title: "L’Amour Flowers",
      description: "Flowers that feel like love—handcrafted in Ahmedabad.",
      type: "website",
      images: [{ url: socialImage, width: 1792, height: 896, alt: "L’Amour Flowers — Flowers that feel like love" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "L’Amour Flowers",
      description: "Flowers that feel like love—handcrafted in Ahmedabad.",
      images: [socialImage],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${sans.variable} ${display.variable}`}>{children}</body></html>;
}
