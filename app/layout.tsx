import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Collaborative Editor - Real-Time Document Collaboration",
  description: "A modern real-time collaborative document editor for seamless teamwork",
  generator: "v0.app",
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
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <header className="site-header bg-background border-b border-border">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-lg font-semibold">Collaborative Editor</div>
              <nav className="text-sm text-muted-foreground">
                <a href="#" className="mr-4 hover:underline">
                  Home
                </a>
                <a href="/api/documents" className="hover:underline">
                  Documents API
                </a>
              </nav>
            </div>
            <div className="text-sm text-muted-foreground">Local MongoDB: {process.env.MONGODB_URI || 'mongodb://localhost:27017'}</div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
