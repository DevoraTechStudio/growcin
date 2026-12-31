"use client"

import * as React from "react"
import { Suspense } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import Script from "next/script"
import { GoogleAnalytics } from "@next/third-parties/google"
import posthog from "posthog-js"

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    clarity?: (...args: unknown[]) => void
  }
}

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com"
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID
const GA_ID = process.env.NEXT_PUBLIC_GA_ID

function RoutePageviewTracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  React.useEffect(() => {
    if (!POSTHOG_KEY || !pathname) return
    const query = searchParams?.toString()
    const url = `${window.location.origin}${pathname}${query ? `?${query}` : ""}`
    posthog.capture("$pageview", { $current_url: url })
  }, [pathname, searchParams])

  return null
}

export function AnalyticsProvider() {
  React.useEffect(() => {
    if (POSTHOG_KEY) {
      posthog.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        person_profiles: "always",
        capture_pageview: false,
        capture_pageleave: true,
        autocapture: true,
      })
    }

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest("a")
      if (!anchor) return

      const href = anchor.getAttribute("href") || ""
      const isAuditForm = href.includes("forms.gle")
      const isWhatsAppBooking = href.includes("wa.me")
      if (!isAuditForm && !isWhatsAppBooking) return

      const eventName = isAuditForm ? "audit_form_clicked" : "whatsapp_booking_clicked"
      const buttonText = anchor.textContent?.trim() || "CTA"
      const pagePath = window.location.pathname

      if (POSTHOG_KEY) {
        posthog.capture(eventName, {
          button_text: buttonText,
          href,
          page_path: pagePath,
        })
      }

      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, {
          button_text: buttonText,
          link_url: href,
          page_path: pagePath,
        })
      }

      if (typeof window.clarity === "function") {
        window.clarity("event", eventName)
      }
    }

    document.addEventListener("click", handleDocumentClick)
    return () => document.removeEventListener("click", handleDocumentClick)
  }, [])

  return (
    <>
      <Suspense fallback={null}>
        <RoutePageviewTracker />
      </Suspense>

      {CLARITY_ID ? (
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_ID}");`,
          }}
        />
      ) : null}

      {GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
    </>
  )
}
