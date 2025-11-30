import type React from "react"
import type { Metadata, Viewport } from "next"
import { Lato } from "next/font/google"
import { Geist_Mono } from "next/font/google"
import "./globals.css"

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Amista Cosmetology Clinic | Premium Skin, Hair & Body Treatments in Hyderabad",
  description:
    "Premier cosmetology clinic in Hyderabad & Vijayawada offering 100+ advanced skin, hair & cosmetic treatments. Expert care with US-FDA approved technology. Book your free consultation today!",
  keywords: [
    "cosmetology clinic Hyderabad",
    "skin treatment",
    "hair transplant",
    "laser hair removal",
    "body contouring",
    "facial surgery",
    "PRP therapy",
    "microblading",
  ],
  authors: [{ name: "Amista Cosmetology Clinic" }],
  openGraph: {
    title: "Amista Cosmetology Clinic | Premium Aesthetic Treatments",
    description:
      "Transform your appearance with world-class cosmetology treatments at Amista. Expert care, US-FDA approved technology, proven results.",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#1F325C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${lato.variable} ${geistMono.variable} font-sans antialiased`}>
        {/* Skip link for accessibility */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  )
}
