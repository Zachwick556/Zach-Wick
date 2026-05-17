import type { Metadata, Viewport } from "next";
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
  title: "Zach Wick | AI-Powered Business Growth",
  description:
    "Portfolio and resume for Zach Wick, focused on AI systems, marketing infrastructure, CRM workflows, websites, automation, and operational growth.",
  keywords: [
    "Zach Wick",
    "AI business systems",
    "marketing automation",
    "Salesforce CRM",
    "business growth",
    "lead generation",
    "operations consultant",
  ],
  authors: [{ name: "Zach Wick" }],
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Job Agent",
    statusBarStyle: "black-translucent",
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Zach Wick | AI-Powered Business Growth",
    description:
      "Business-focused builder helping companies generate leads, improve efficiency, automate workflows, and increase net profit.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#05070c",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
