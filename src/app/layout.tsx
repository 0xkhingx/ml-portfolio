import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Kalam } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { JsonLd, personJsonLd, websiteJsonLd } from "@/components/seo/json-ld";
import { ThemeProvider } from "@/components/theme/provider";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

// Handwriting for the margin notes and the trail labels.
const kalam = Kalam({
  variable: "--font-kalam",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://0xkhingx.cv";

const googleVerification =
  process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Oluwadamilare “Dre” Ogundele · AI & Software Engineer, Lagos",
    template: "%s · 0xkhingx",
  },
  description:
    "Dre, known online as 0xkhingx, is a software engineer building end-to-end products across web applications, machine learning and product engineering: Python, TypeScript, React/Next.js, from data pipelines and APIs to interfaces and deployment.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Oluwadamilare Ogundele", url: siteUrl }],
  creator: "Oluwadamilare Ogundele",
  publisher: "0xkhingx",
  ...(googleVerification
    ? { verification: { google: googleVerification } }
    : {}),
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Oluwadamilare “Dre” Ogundele · AI & Software Engineer, Lagos",
    title: "Oluwadamilare “Dre” Ogundele · AI & Software Engineer, Lagos",
    description:
      "Dre, known online as 0xkhingx, is a software engineer building end-to-end products across web applications, machine learning and product engineering.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "0xkhingx · Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Oluwadamilare “Dre” Ogundele · AI & Software Engineer, Lagos",
    description:
      "Dre, known online as 0xkhingx, is a software engineer building end-to-end products across web applications, machine learning and product engineering.",
    creator: "@0xkhingx",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#141415",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${kalam.variable} h-full antialiased`}
    >
      <body className="overflow-x-clip font-sans">
        <JsonLd data={[websiteJsonLd(siteUrl), personJsonLd(siteUrl)]} />
        <ThemeProvider>
          <div className="mx-auto flex min-h-svh w-full max-w-[640px] flex-col px-5 pb-16 pt-12 text-[15px] leading-relaxed sm:pt-20 sm:text-base">
            <SiteHeader />
            <main className="mt-16 flex-1 sm:mt-20">{children}</main>
            <SiteFooter />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
