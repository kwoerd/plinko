import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Baseball Plinko Game",
  description: "A baseball-themed Plinko game where you drop a ball and try to hit a home run!",
  icons: {
    icon: "/baseball-icon.png",
    apple: "/baseball-icon.png",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/baseball-icon.png" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
