import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Le Solutions & Holdings LLC | Software Solutions & Investment",
  description: "Empowering businesses through innovative software solutions and strategic investments. Custom software development, web solutions, and technology consulting.",
  keywords: ["software development", "web solutions", "investment", "technology consulting", "custom software"],
  authors: [{ name: "Le Solutions & Holdings LLC" }],
  openGraph: {
    title: "Le Solutions & Holdings LLC",
    description: "Empowering businesses through innovative software solutions and strategic investments.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="pt-16 min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
