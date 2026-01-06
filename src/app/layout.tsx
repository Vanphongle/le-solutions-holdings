import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://lesolutionsholdings.com'),
  title: {
    default: "Le Solutions | Digital Future Built Today",
    template: "%s | Le Solutions"
  },
  description: "We craft high-performance software and meaningful investments. Bridging the gap between technical complexity and business value.",
  keywords: ["software development", "investment", "SaaS", "Next.js", "consulting", "technology"],
  authors: [{ name: "Le Solutions & Holdings LLC" }],
  creator: "Le Solutions & Holdings LLC",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lesolutionsholdings.com",
    title: "Le Solutions | Building the Digital Future",
    description: "Premium software solutions and strategic technology investments.",
    siteName: "Le Solutions & Holdings",
    images: [
      {
        url: "/og-image.jpg", // We would generate this in a real scenario
        width: 1200,
        height: 630,
        alt: "Le Solutions Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Le Solutions | Building the Digital Future",
    description: "Premium software solutions and strategic technology investments.",
    creator: "@lesolutions",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased text-foreground bg-background selection:bg-primary selection:text-primary-foreground`}>
        <Header />
        <main className="min-h-screen relative overflow-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
