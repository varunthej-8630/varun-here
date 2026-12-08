import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "./components/nav";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Footer from "./components/footer";
import { ThemeProvider } from "./components/theme-switch";
import { metaData, personIdentity } from "./lib/config";
import { getRootEntityGraph } from "./lib/schema";
import { JsonLd } from "./components/json-ld";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(metaData.baseUrl),
  verification: {
    google: "bIvAS8fyq3jDzW2AhHxbS2toknBaW8sFm8RcZJeD9rU",
  },
  title: {
    default: metaData.title,
    template: `%s | ${metaData.name} (Varunthej)`,
  },
  description: metaData.description,
  keywords: metaData.keywords,
  authors: [{ name: metaData.name, url: metaData.baseUrl }],
  creator: metaData.name,
  publisher: metaData.name,
  openGraph: {
    images: [
      {
        url: metaData.ogImage,
        width: 1200,
        height: 630,
        alt: metaData.title,
      },
    ],
    title: metaData.title,
    description: metaData.description,
    url: `${metaData.baseUrl}/`,
    siteName: `${personIdentity.fullName} (${personIdentity.alternateNames[1]})`,
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: metaData.title,
    description: metaData.description,
    card: "summary_large_image",
    images: [metaData.ogImage],
  },
  icons: {
    icon: personIdentity.portraitPath,
    apple: personIdentity.portraitPath,
  },
  alternates: {
    types: {
      "application/rss+xml": "/rss.xml",
      "application/atom+xml": "/atom.xml",
      "application/feed+json": "/feed.json",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.className}`} suppressHydrationWarning>
      <head>
        <JsonLd data={getRootEntityGraph()} />
        <link
          rel="alternate"
          type="application/rss+xml"
          href="/rss.xml"
          title="RSS Feed"
        />
        <link
          rel="alternate"
          type="application/atom+xml"
          href="/atom.xml"
          title="Atom Feed"
        />
        <link
          rel="alternate"
          type="application/feed+json"
          href="/feed.json"
          title="JSON Feed"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col items-center justify-between">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="w-full flex flex-col items-center px-4 sm:px-6 md:px-8 py-4 sm:py-6 max-w-[820px] mx-auto">
            <Navbar />
            <main className="w-full flex-auto min-w-0">{children}</main>
            <Footer />
          </div>
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
