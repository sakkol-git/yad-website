import { SkipToContent } from "@/shared/components/layout/SkipToContent";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Kantumruy_Pro } from "next/font/google";
import { headers } from "next/headers";
import { getLocale } from "next-intl/server";
import { AuthProvider } from "@/providers/AuthProvider";
import { Toaster } from "sonner";
import { OfflineBanner } from "@/shared/components/ui/OfflineBanner";
import { ExitIntentToast } from "@/shared/components/ui/ExitIntentToast";
import { MATERIAL_ICONS_STYLESHEET, loadIconFont } from "@/shared/constants/material-icons";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const kantumruyPro = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-kantumruy-pro",
  display: "swap",
  // Used only for Khmer text, so it is fetched when such text is on the page instead of preloaded.
  preload: false,
});

// Only the italic is used (homepage headline and photo captions).
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-playfair-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "light",
};

const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : process.env.NEXT_PUBLIC_SITE_URL || "https://yadkh.org";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "YAD — Youth Advancement for Development Cambodia",
    template: "%s | YAD Cambodia",
  },
  description:
    "YAD is a Cambodian NGO empowering youth to lead tomorrow through education, digital innovation, dormitory programs, and community development in slums.",
  applicationName: "YAD Cambodia",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  formatDetection: { email: false, address: false, telephone: false },
  keywords: [
    "NGO Cambodia",
    "Youth Development Cambodia",
    "Education NGO Cambodia",
    "Cambodia Tech",
    "YAD Cambodia",
    "Youth Empowerment",
    "Cambodia Community Programs",
    "Nonprofit Organization Cambodia",
  ],
  authors: [{ name: "YAD Cambodia", url: "https://yadkh.org" }],
  creator: "YAD Cambodia",
  publisher: "Youth Advancement for Development",
  openGraph: {
    title: "YAD — Youth Advancement for Development Cambodia",
    description:
      "YAD is a Cambodian NGO empowering youth to lead tomorrow through education, digital innovation, and community development.",
    url: "/",
    siteName: "YAD Cambodia",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YAD — Youth Advancement for Development Cambodia",
    description:
      "YAD is a Cambodian NGO empowering youth to lead tomorrow through education, digital innovation, and community development.",
    creator: "@YADCambodia",
    site: "@YADCambodia",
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
  // Small copies of the logo: browsers fetch the icon on every first visit.
  icons: {
    icon: { url: "/assets/images/yad-icon-64.png", sizes: "64x64", type: "image/png" },
    shortcut: "/assets/images/yad-icon-64.png",
    apple: { url: "/assets/images/yad-apple-touch-180.png", sizes: "180x180" },
  },
  appleWebApp: {
    title: "YAD Cambodia",
    statusBarStyle: "default",
    capable: true,
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  // Set per request by src/proxy.ts for the Content Security Policy.
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang={locale} className="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/*
          Icon font: only the icons the site uses (see material-icons.ts), loaded without blocking
          the first paint. Icons stay invisible until the font is ready (at most 3 s) so their
          names never flash as text.
        */}
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: loadIconFont(MATERIAL_ICONS_STYLESHEET) }}
        />
        <noscript>
          <link rel="stylesheet" href={MATERIAL_ICONS_STYLESHEET} />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NGO",
              name: "Youth Advancement for Development (YAD)",
              url: "https://yadkh.org",
              logo: "https://yadkh.org/assets/images/yad_logo.png",
              description:
                "Empowering Cambodian youth through education and community development.",
              address: { "@type": "PostalAddress", addressCountry: "KH" },
              sameAs: [],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "DonateAction",
              agent: { "@type": "Organization", name: "Youth Advancement for Development (YAD)" },
            }),
          }}
        />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${playfairDisplay.variable} ${kantumruyPro.variable} bg-surface text-on-surface font-body-md antialiased overflow-x-hidden`}
        style={{ fontFamily: "var(--font-plus-jakarta-sans), system-ui, sans-serif" }}
        suppressHydrationWarning
      >
        <SkipToContent />
        <AuthProvider>
          {children}
          <OfflineBanner />
          <ExitIntentToast />
          <Toaster position="top-center" />
        </AuthProvider>
      </body>
    </html>
  );
}
