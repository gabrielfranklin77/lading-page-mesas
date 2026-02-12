import type React from "react"
import type { Metadata, Viewport } from "next"
import { Manrope, Inter } from "next/font/google"
import "./globals.css"

const fontSans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
})

const fontHeading = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  title: "MySAAS - Inteligencia Competitiva para o Mercado SaaS",
  description:
    "Descubra, analise e clone SaaS lucrativas. Acesse dados de mais de 240.000 marcas, criativos de ads, IA estrategica e oportunidades validadas em tempo real.",
  keywords: [
    "SaaS",
    "inteligencia competitiva",
    "micro-SaaS",
    "analise de mercado",
    "oportunidades SaaS",
  ],
}

export const viewport: Viewport = {
  themeColor: "#0a0f1e",
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontHeading.variable} font-sans antialiased`}
      >
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
