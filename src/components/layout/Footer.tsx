"use client"

import * as React from "react"
import Link from "next/link"

interface FooterLink {
  name: string
  href: string
}

interface FooterColumn {
  title: string
  links: FooterLink[]
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { name: "Meta ads monitoring", href: "/platform/" },
      { name: "Pricing", href: "/pricing/" },
      { name: "For Agencies", href: "/solutions/agency/" },
      { name: "For Solopreneurs", href: "/solutions/solopreneurs/" },
    ],
  },
  {
    title: "Features",
    links: [
      { name: "Creative Fatigue Detection", href: "/features/creative-fatigue-detection/" },
      { name: "Meta Ads Diagnosis Guide", href: "/meta-ads-diagnosis/" },
      { name: "Why Is My CPA Increasing?", href: "/meta-ads-cpa-increasing/" },
    ],
  },
  {
    title: "Guides",
    links: [
      { name: "Audit Account", href: "/guides/audit-account/" },
      { name: "Budget Planner", href: "/meta-ads-budget-calculator/" },
      { name: "Media Audit", href: "/guides/media-audit/" },
      { name: "ROI Calculator", href: "/guides/roi-calculator/" },
      { name: "Ad Sentinel", href: "/guides/ad-sentinel/" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Our Story", href: "/about/" },
      { name: "Fact Sheet", href: "/about/facts/" },
      { name: "Partners", href: "/partners/" },
      { name: "Blog", href: "/blog/" },
      { name: "Security & Trust", href: "/security/" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Help Center", href: "/help/" },
      { name: "Documentation", href: "/docs/" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Terms & Conditions", href: "/legal/terms-conditions/" },
      { name: "Privacy Policy", href: "/legal/privacy/" },
      { name: "Platform Agreement", href: "/legal/platform-agreement/" },
      { name: "Offer Terms", href: "/legal/offer-terms/" },
      { name: "Prohibited Activities", href: "/legal/prohibited-activities/" },
      { name: "Refund Policy", href: "/legal/refund-policy/" },
    ],
  },
]

export function Footer() {
  const [openAccordion, setOpenAccordion] = React.useState<string | null>(null)

  const toggleAccordion = (title: string) => {
    setOpenAccordion((prev) => (prev === title ? null : title))
  }

  return (
    <footer className="relative z-10 bg-white border-t border-slate-100 flex-shrink-0">
      {/* Clean 6-Column Navigation with Subtle Vertical Rules */}
      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-20">
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 inset-x-10 pointer-events-none bg-[linear-gradient(to_right,rgba(15,23,42,0.035)_1px,transparent_1px)] bg-[size:calc(100%/6)_100%]"
        />

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-0 sm:gap-y-10 lg:gap-y-0">
          {FOOTER_COLUMNS.map((col) => {
            const isOpen = openAccordion === col.title
            return (
              <div
                key={col.title}
                className="flex flex-col border-b sm:border-b-0 border-slate-100 last:border-b-0 lg:px-5 first:lg:pl-0 last:lg:pr-0"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleAccordion(col.title)}
                  className="flex items-center justify-between w-full py-4 sm:py-0 sm:mb-5 sm:cursor-default"
                >
                  <h3 className="text-[11px] font-bold tracking-[0.16em] text-slate-400 uppercase">
                    {col.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`material-symbols-outlined text-slate-400 transition-transform duration-200 sm:hidden ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  >
                    expand_more
                  </span>
                </button>

                <ul
                  className={`flex flex-col gap-3.5 overflow-hidden transition-all duration-200 sm:h-auto sm:opacity-100 ${
                    isOpen ? "h-auto opacity-100 pb-4" : "h-0 opacity-0 sm:flex sm:pb-0"
                  }`}
                >
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-[13.5px] font-medium text-slate-600 hover:text-[#7C3AED] transition-colors block leading-snug"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Operational Bar */}
      <div className="border-t border-slate-100 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-7 flex flex-col md:flex-row justify-between items-center gap-5">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center md:justify-start text-[11px] font-medium text-slate-500">
            <Link
              href="/"
              className="flex items-center gap-2 text-slate-900 font-bold hover:opacity-80 transition-opacity"
            >
              <img src="/growcin-logo.png?v=2" alt="Growcin" className="w-5 h-5 object-contain" />
              <span className="text-sm font-bold tracking-tight">
                Grow<span className="text-[#A855F7]">cin</span>
              </span>
            </Link>
            <span>&copy; {new Date().getFullYear()} Growcin. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/918866314513?text=Hi%20Growcin%2C%20I%20would%20like%20to%20book%20a%20demo."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-5 h-5 text-slate-500 hover:text-emerald-600 transition-colors"
              aria-label="Growcin on WhatsApp"
            >
              <svg className="w-4 h-4 fill-current block" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/growcin.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-5 h-5 text-slate-500 hover:text-[#E1306C] transition-colors"
              aria-label="Growcin on Instagram"
            >
              <svg className="w-4 h-4 fill-current block" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/devora-tech-studio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-5 h-5 text-slate-500 hover:text-[#0A66C2] transition-colors"
              aria-label="Growcin on LinkedIn"
            >
              <svg className="w-4 h-4 fill-current block" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <div className="h-4 w-px bg-slate-200 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-emerald-600 font-bold tracking-widest text-[9px] uppercase whitespace-nowrap">
                System Operational
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
