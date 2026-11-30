import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@/components/quartz/styles.css";
import "@/components/next-of-kin/vault-status.css";
import { blogPosts } from "@/lib/data";
import { SiteChrome } from "@/components/SiteChrome";

const widgetPosts = [
  blogPosts.find((post) => post.slug === "tailwind-the-last-css-framework-3")!,
  blogPosts.find((post) => post.slug === "vibe-coding-101-and-figma-make-2")!,
];

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://austinskhosana.com"),
  title: "Austin Skhosana's Portfolio",
  description: "Works by Austin Skhosana",
  openGraph: {
    title: "Austin Skhosana's Portfolio",
    description: "Works by Austin Skhosana",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Austin Skhosana's Portfolio",
    description: "Works by Austin Skhosana",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="portfolio-root min-h-full flex flex-col font-sans text-foreground">
        <SiteChrome widgetPosts={widgetPosts}>{children}</SiteChrome>
      </body>
    </html>
  );
}
