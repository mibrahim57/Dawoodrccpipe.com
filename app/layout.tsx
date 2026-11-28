import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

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
  "frame-src 'none'",
  "media-src 'none'",
  "worker-src 'none'",
  "manifest-src 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"])
].join("; ");

const description =
  "Dawood RCC Pipe – ASTM C-76 Class II, III & IV RCC pipes, 12\" to 48\", manufactured in Karachi since 1967. Storm drains, sewerage, culverts and cable ducts across Pakistan.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dawoodrccpipe.com"),
  title: "Dawood RCC Pipe | ASTM C-76 RCC Pipes, Karachi Since 1967",
  description,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon-d.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-d.svg", type: "image/svg+xml", sizes: "any" }
    ],
    apple: [{ url: "/apple-touch-icon-d.png", sizes: "180x180" }]
  },
  openGraph: {
    type: "website",
    url: "https://dawoodrccpipe.com/",
    siteName: "Dawood RCC Pipe",
    title: "Dawood RCC Pipe | ASTM C-76 RCC Pipes, Karachi Since 1967",
    description,
    images: [{ url: "/images/factory/hero-yard.jpg", width: 2000, height: 889, alt: "RCC pipes in the Dawood RCC Pipe stock yard, Karachi" }]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAF7F1"
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Dawood RCC Pipe",
  url: "https://dawoodrccpipe.com",
  logo: "https://dawoodrccpipe.com/images/logo.png",
  foundingDate: "1967",
  email: "info@dawoodrccpipe.com",
  telephone: "+92-300-2607710",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kathore, Super Highway",
    addressLocality: "Karachi",
    addressCountry: "PK"
  },
  hasMap: "https://www.google.com/maps/search/?api=1&query=Kathore+Super+Highway+Karachi"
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
