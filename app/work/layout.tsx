import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Work | JMedia Creations Portfolio",
  description: "Explore our curated brand works across videography, social media, and web design. See how we help brands move people with cinematic storytelling.",
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
