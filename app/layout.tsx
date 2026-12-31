import type React from "react"
import "@/app/globals.css"
import type { Metadata } from "next"
import { Alexandria, Archivo, Inter } from "next/font/google"
import TopBar from "@/components/top-bar"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/contexts/language-context"
import AIChatbot from "@/components/ai-chatbot"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" })
const alexandria = Alexandria({ subsets: ["arabic"], variable: "--font-alexandria", preload: false })

export const metadata: Metadata = {
  title: "Photography Club FSM",
  description: "Site officiel du Photography Club de la Faculté des Sciences de Meknès",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png", sizes: "64x64" },
    ],
    apple: "/apple-icon.png",
  },
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning>
      <body className={`${inter.variable} ${archivo.variable} ${alexandria.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            <TopBar />
            <Header />
            <main>{children}</main>
            <Footer />
            <AIChatbot />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
