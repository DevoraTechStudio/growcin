"use client"

import * as React from "react"
import Link from "next/link"
import { LayeredGlassBadge } from "@/components/marketing/VisualIllustrations"

export default function PhilosophyPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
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
                  Operating Ethos
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                Cut silent waste{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  before raising budget
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Calm, repeatable systems outperform constant manual hustle. Patch dead hours, respect learning stability, and only scale campaigns backed by steady proof.
              </p>

              <a
                href="https://forms.gle/36tzEAi9VzfcBD9EA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
              >
                <span>Run Free Read-Only Audit</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>

            <LayeredGlassBadge icon="balance" accent="purple" label="Systems First" />
          </div>
        </div>
      </section>

      <section className="py-16 pb-24 bg-white">
        <div className="container mx-auto max-w-4xl px-6 space-y-6 text-slate-700 text-base leading-relaxed">
          <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">1. Quiet Dashboards Aren&apos;t Proof of Health</h2>
            <p>
              Creative burnout and rising frequency build gradually days before a campaign fails openly. Strong monitoring flags early movement while fixes are still inexpensive.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">2. Reclaim Dead Hours First</h2>
            <p>
              Eliminating low-intent overnight spend is simple arithmetic—improving efficiency immediately without adding fresh ad budget or rewriting offers.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">3. Protect Learning Stability</h2>
            <p>
              Constant tinkering resets optimization loops. We favor one clean, evidence-backed edit followed by patience over ten reactive adjustments.
            </p>
          </div>

          <div className="pt-4 text-center">
            <Link href="/methodology/" className="text-sm font-bold text-[#A855F7] hover:underline">
              Read how we apply this inside our methodology &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
