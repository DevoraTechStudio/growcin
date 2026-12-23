"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { FinalCTA } from "@/components/layout/FinalCTA"

const STANDALONE_ROUTES = ["/login", "/signup"]

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isStandalone = STANDALONE_ROUTES.some(
    (route) => pathname === route || pathname === `${route}/`
  )

  if (isStandalone) {
    return <main className="flex-1 relative z-10">{children}</main>
  }

  return (
    <>
      <Navbar />
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />
      <main className="flex-1 relative z-10">{children}</main>
      <FinalCTA />
      <Footer />
    </>
  )
}
