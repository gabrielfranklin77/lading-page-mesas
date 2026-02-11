import type React from "react"
import type { Metadata, Viewport } from "next"
import { Manrope, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "MySAAS - Inteligencia Competitiva para o Mercado SaaS",
  description: "Descubra, analise e clone SaaS lucrativas. Acesse dados de mais de 240.000 marcas, criativos de ads, IA estrategica e oportunidades validadas em tempo real.",
  keywords: ["SaaS", "inteligencia competitiva", "micro-SaaS", "analise de mercado", "oportunidades SaaS"],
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
    <html lang="pt-BR" className="dark">
      <body className={`${manrope.variable} ${inter.variable} font-sans antialiased`}>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
