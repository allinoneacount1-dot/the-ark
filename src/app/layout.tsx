import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "The Ark — A Digital Civilization",
  description:
    "The Ark is a living digital civilization. Sovereign identity, transparent treasury, collective intelligence, and decentralized governance — all in one ecosystem.",
  keywords: [
    "digital civilization",
    "DAO",
    "decentralized",
    "Web3",
    "governance",
    "identity",
    "treasury",
    "AI agents",
  ],
  openGraph: {
    title: "The Ark — A Digital Civilization",
    description:
      "Built by many, owned by all. Where identity is sovereign and governance is code.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[var(--ark-black)] text-white min-h-screen">
        <Navbar />
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}
