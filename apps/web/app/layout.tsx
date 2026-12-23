import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google"
import type { Metadata } from "next"

import "@workspace/ui/globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@workspace/ui/lib/utils"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
})

const SITE_URL = "https://www.drishx.com"
const SITE_TITLE = "DrishX | Wholesale Optical Lenses | Official Platform"
const SITE_DESCRIPTION =
  "B2B wholesale optical-lens platform for optical shops. Browse live factory inventory, order single vision, progressive, kryptok, and custom Rx lenses, and track dispatch in real time."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "DrishX",
    "wholesale optical lenses",
    "B2B optical lens supplier",
    "uncut optical lenses",
    "single vision lenses",
    "progressive lenses",
    "kryptok bifocal lenses",
    "blue cut lenses",
    "Rx optical lab",
    "optical wholesale India",
    "optical wholesale Delhi",
  ],
  authors: [{ name: "DrishX", url: SITE_URL }],
  creator: "DrishX",
  publisher: "DrishX",
  alternates: {
    canonical: "/",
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
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "DrishX",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        alt: "DrishX — Wholesale Optical Lenses Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "dark antialiased",
        geistSans.variable,
        geistMono.variable,
        cormorant.variable
      )}
    >
      <body className="min-h-screen bg-[#0B0F14] text-[#EAF0FA]">
        <ThemeProvider defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
