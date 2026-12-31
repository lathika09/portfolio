import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";

import { CustomCursor } from "@/components/layout/custom-cursor";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/layout/motion-provider";
import { Navbar } from "@/components/layout/navbar";
import { ScrollHud } from "@/components/layout/scroll-hud";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { PortfolioJsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/data/experience";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem("lk-theme");
    var resolved = stored === "light" || stored === "dark" ? stored : "dark";
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = resolved;
  } catch (e) {
    document.documentElement.dataset.theme = "dark";
    document.documentElement.style.colorScheme = "dark";
  }
})();
`;

const siteUrl = getSiteUrl();
const ogImageUrl = `${siteUrl}/images/og/og-banner.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Lathika Kotian",
    "Software Developer",
    "Frontend Developer",
    "Full Stack Developer",
    "Angular",
    "React.js",
    "Next.js",
    "Express.js",
    "RabbitMQ",
    "Microservices",
    "PostgreSQL",
    "Sequelize",
    "TypeScript",
    "Tailwind CSS",
  ],
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: ogImageUrl,
        width: 1733,
        height: 907,
        alt: "Lathika Kotian — Software Developer | Driven by Curiosity. Defined by Code.",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#090B12",
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <PortfolioJsonLd />
      </head>
      <body className="flex min-h-dvh flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only fixed top-4 left-4 z-50 rounded-md bg-highlight px-4 py-2 font-mono text-xs font-semibold text-highlight-foreground focus:not-sr-only focus:outline-none"
        >
          Skip to main content
        </a>

        <ThemeProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              <CustomCursor />
              <Navbar />
              <ScrollHud />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
            </SmoothScrollProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
