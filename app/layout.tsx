import type { Metadata } from "next";
import { Inter, Noto_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const notoSerif = Noto_Serif({ subsets: ["latin"], style: ["italic", "normal"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "JMedia Creations | Built Different. Shot Different.",
  description: "A premium cinematic agency building brands people actually remember. Videography, Social Media, and Web Design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${notoSerif.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
