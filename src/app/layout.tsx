import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { MainLayout } from "@/components/layout/main-layout";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://portfolio-eosin-eight-60.vercel.app";
const authorName = "Your Name";
const authorGithub = "https://github.com/yourusername";
const authorLinkedin = "https://linkedin.com/in/yourusername";
const authorTelegram = "https://t.me/yourusername";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: authorName,
      url: siteUrl,
      sameAs: [authorGithub, authorLinkedin, authorTelegram],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "Prisma",
        "Docker",
        "AI Integration",
        "IoT",
        "Full Stack Development",
      ],
      jobTitle: "Full Stack Developer",
      worksFor: {
        "@type": "Organization",
        name: "Freelance",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Portfolio — Full Stack Developer",
      description: "Строю надежные B2B веб-приложения на Next.js и Python. Специализируюсь на IoT-дашбордах и AI-интеграциях.",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Portfolio — Full Stack Developer",
    template: "%s | Portfolio",
  },
  description: "Строю надежные B2B веб-приложения на Next.js и Python. Специализируюсь на IoT-дашбордах и AI-интеграциях.",
  keywords: ["Next.js", "React", "TypeScript", "Python", "FastAPI", "Full Stack Developer", "Portfolio"],
  authors: [{ name: authorName }],
  creator: authorName,
  publisher: authorName,
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteUrl,
    siteName: "Portfolio",
    title: "Portfolio — Full Stack Developer",
    description: "Строю надежные B2B веб-приложения на Next.js и Python.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio — Full Stack Developer",
    description: "Строю надежные B2B веб-приложения на Next.js и Python.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/icon-192.svg",
  },
  manifest: "/site.webmanifest",
  other: {
    "script:ld+json": JSON.stringify(jsonLd),
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="alternate" type="application/rss+xml" title="Portfolio Blog RSS" href="/feed.xml" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <Analytics />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MainLayout>{children}</MainLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}