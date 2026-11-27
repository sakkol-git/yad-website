import { SkipToContent } from "@/shared/components/layout/SkipToContent";
import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Kantumruy_Pro } from "next/font/google";
import { cookies } from "next/headers";
import { CONSENT_PREFERENCE_KEY, isConsentPreference } from "@/shared/lib/consent-preference";
import { getLocale } from "next-intl/server";
import { AuthProvider } from "@/providers/AuthProvider";
import { CookieConsent } from "@/shared/components/ui/CookieConsent";
import { Toaster } from "sonner";
import { OfflineBanner } from "@/shared/components/ui/OfflineBanner";
import { ExitIntentToast } from "@/shared/components/ui/ExitIntentToast";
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
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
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
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      "km-KH": "/km-KH",
    },
  },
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
  icons: {
    icon: "/assets/images/yad_logo.png",
    shortcut: "/assets/images/yad_logo.png",
    apple: "/assets/images/yad_logo.png",
  },
  appleWebApp: {
    title: "YAD Cambodia",
    statusBarStyle: "default",
    capable: true,
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "google-site-verification-code-here",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [locale, cookieStore] = await Promise.all([getLocale(), cookies()]);
  const hasConsentPreference = isConsentPreference(cookieStore.get(CONSENT_PREFERENCE_KEY)?.value);
  return (
    <html lang={locale} className="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="preload"
          as="style"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NGO",
              name: "Youth Action for Development (YAD)",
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
              agent: { "@type": "Organization", name: "Youth Action for Development (YAD)" },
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
          <CookieConsent hasConsentPreference={hasConsentPreference} />
          <OfflineBanner />
          <ExitIntentToast />
          <Toaster position="top-center" />
        </AuthProvider>
      </body>
    </html>
  );
}
