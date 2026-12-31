"use client"

import * as React from "react"
import Link from "next/link"
import { PartnerEcosystemGraphic } from "@/components/marketing/VisualIllustrations"

export default function PartnersPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden pt-36 pb-16 lg:pt-48 lg:pb-20 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_75%,#FFFFFF_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[1100px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.04) 50%, rgba(168,85,247,0) 75%)",
          }}
        />

        <div className="container relative z-10 mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
                  Partner Network
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                Spot Meta issues across{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  every client you advise
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Partner with Growcin to run faster prospect audits, protect retainer retention with continuous monitoring, and earn recurring partner revenue share.
              </p>

              <a
                href="https://forms.gle/36tzEAi9VzfcBD9EA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
              >
                <span>Apply for Partnership</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>

            <PartnerEcosystemGraphic />
          </div>
        </div>
      </section>

      {/* WHAT AGENCIES GET */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Partner Benefits
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              What agency partners get
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">handshake</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Prospect Audit Support</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Run read-only diagnostics on prospective Meta ad accounts to uncover waste and win higher-trust retainers.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">payments</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Recurring Revenue Share</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Earn a 25% recurring referral share on active subscriptions onboarded through your partner link.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">support_agent</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Direct Engineering Access</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Priority onboarding assistance, white-label setup support, and a direct channel to our product team.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link href="/solutions/agency/" className="text-sm font-bold text-[#A855F7] hover:underline">
              Explore the full Agency workflow &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
