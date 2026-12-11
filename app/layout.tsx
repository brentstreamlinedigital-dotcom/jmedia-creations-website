import type { Metadata } from "next";
import { Inter, Noto_Serif } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@/components/Analytics";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const notoSerif = Noto_Serif({ subsets: ["latin"], style: ["italic", "normal"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL("https://jmedia-creations.com"),
  title: "JMedia Creations | Built Different. Shot Different.",
  description: "An Eastern Cape creative studio building brands people actually remember. Videography, photography, social media and web design across South Africa.",
  icons: {
    icon: "/logo-bold-light.png",
    apple: "/logo-bold-light.png",
  },
  openGraph: {
    title: "JMedia Creations | Built Different. Shot Different.",
    description: "An Eastern Cape creative studio building brands people actually remember. Videography, photography, social media and web design across South Africa.",
    url: "https://jmedia-creations.com",
    siteName: "JMedia Creations",
    images: [
      {
        url: "/logo-bold-stacked.png",
        width: 1200,
        height: 630,
        alt: "JMedia Creations Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JMedia Creations | Built Different. Shot Different.",
    description: "An Eastern Cape creative studio building brands people actually remember. Videography, photography, social media and web design across South Africa.",
    images: ["/logo-bold-stacked.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const ga_id = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${notoSerif.variable} font-sans`}>
        {ga_id && <GoogleAnalytics ga_id={ga_id} />}
        {children}
      </body>
    </html>
  );
}
