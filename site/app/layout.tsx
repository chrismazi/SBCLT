import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
export const metadata: Metadata = {
  title: "SBCLT | English & Kinyarwanda Translation",
  description: "Find your words in English and Kinyarwanda. Explore the SBCLT translation demo, everyday expressions, and the research behind the project.",
}
export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
