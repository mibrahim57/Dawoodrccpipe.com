import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Assistant from "./components/assistant/Assistant";
import Footer from "./components/Footer";
import Header from "./components/Header";
import JsonLd from "./components/JsonLd";
import { SITE_URL, organizationJsonLd, pageMetadata } from "./lib/seo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap"
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap"
});

function assistantOrigin(): string {
  const url = process.env.NEXT_PUBLIC_ASSISTANT_URL;
  if (!url) return "";
  try {
    return new URL(url).origin;
  } catch {
    return "";
  }
}

const isDev = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self' https://formspree.io${assistantOrigin() ? ` ${assistantOrigin()}` : ""}${isDev ? " ws:" : ""}`,
  "form-action https://formspree.io",
  "object-src 'none'",
  "base-uri 'none'",
  // Google Maps embed (factory location map) only.
  "frame-src https://maps.google.com https://www.google.com",
  "media-src 'none'",
  "worker-src 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"])
].join("; ");

// Site-wide defaults. Each page sets its own title, description, canonical, Open Graph and Twitter tags via pageMetadata().
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({
    title: "Dawood RCC Pipe | ASTM C-76 RCC Pipes, Karachi Since 1967",
    description:
      "Dawood RCC Pipe – ASTM C-76 Class II, III & IV RCC pipes, 12\" to 48\", manufactured in Karachi since 1967. Storm drains, sewerage, culverts and cable ducts across Pakistan.",
    path: "/"
  }),
  icons: {
    icon: [
      { url: "/favicon-d.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-d.svg", type: "image/svg+xml", sizes: "any" }
    ],
    apple: [{ url: "/apple-touch-icon-d.png", sizes: "180x180" }]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF7F1"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={contentSecurityPolicy} />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <JsonLd data={organizationJsonLd} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:shadow"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Assistant />
      </body>
    </html>
  );
}
