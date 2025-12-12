import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Carolina Elias - Psicoterapeuta, Mentora e Coach",
  description:
    "Psicoterapia, Mentoria de Mulheres e Teen & Kids Coaching. Transforme sua vida emocional com acompanhamento especializado e acolhedor em Tatuí, São Paulo.",
  keywords: [
    "psicoterapia",
    "mentoria",
    "coaching",
    "teen coach",
    "kids coach",
    "Tatuí",
    "São Paulo",
    "TRG",
    "desenvolvimento humano",
  ],
  authors: [{ name: "Carolina Elias" }],
  openGraph: {
    title: "Carolina Elias - Psicoterapeuta, Mentora e Coach",
    description: "Reescreva sua história. Desperte seu potencial.",
    type: "website",
    locale: "pt_BR",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
