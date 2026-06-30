import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI経営基盤｜売上利益を上げるAI業務OS",
  description:
    "AI研修ではなく、実際の業務・営業・マーケティングに入り込み、工数削減・SaaS代替・営業支援・内製化を実現するAI経営基盤です。貴社をAIネイティブな会社へ変革します。",
  openGraph: {
    title: "AI経営基盤｜売上利益を上げるAI業務OS",
    description:
      "AI研修ではなく、実際の業務・営業・マーケティングに入り込み、工数削減・SaaS代替・営業支援・内製化を実現するAI経営基盤です。貴社をAIネイティブな会社へ変革します。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
