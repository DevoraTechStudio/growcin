import type { Metadata } from "next"
import Link from "next/link"
import { ChannelChatPreview } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Website AI Chatbot for Lead Capture",
  description:
    "Custom-trained website AI chatbot that answers product questions, qualifies paid-ad visitors, and routes high-intent bookings.",
  alternates: {
    canonical: "https://www.growcin.com/platform/website-ai-chatbot/",
  },
}

const SETUP_STEPS = [
  { num: "01", title: "Add your site context", desc: "Feed product pages, FAQs, and service terms so replies stay grounded in your actual offer." },
  { num: "02", title: "Match brand style", desc: "Adjust widget color, tone, greeting prompt, and lead-capture fields to blend cleanly into your site." },
  { num: "03", title: "Embed & track outcomes", desc: "Drop one snippet onto your landing pages and review captured intent directly inside Growcin." },
]

export default function WebsiteAIChatbotPage() {
  return (
    <div className="flex flex-col w-full overflow-x-clip">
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
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
                  On-Site Lead Capture
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                Answer &amp; qualify paid-ad{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  visitors instantly
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Stop paying for landing-page clicks that bounce with unanswered questions. Deploy a brand-matched AI assistant trained on your exact offer, pricing, and booking link.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Request Chatbot Access</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
                </a>
                <Link
                  href="/platform/"
                  className="px-6 py-4 rounded-full border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  Back to Platform
                </Link>
              </div>
            </div>

            <ChannelChatPreview
              variant="web"
              headerTitle="Site Assistant"
              headerSubtitle="Trained on your offer"
              badge="Sample"
              messages={[
                { from: "out", text: "Do you handle multi-client ad accounts?" },
                { from: "in", text: "Yes—our Agency plan covers 15 ad accounts with white-label reports. Want to book a walkthrough?" },
                { from: "out", text: "Sure, tomorrow afternoon works." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* CORE BENEFITS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Built to protect conversion rate on ad landing pages
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">psychology</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Custom Knowledge Base</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Grounded in your website URLs, pricing tables, and FAQs so answers stay accurate and aligned with your positioning.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">calendar_month</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Direct Call Booking</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Route qualified visitors straight to your Google Calendar or CRM scheduling link before they close the tab.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">insights</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Objection Visibility</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                See the repeated questions visitors ask so you can tighten ad copy and landing-page headlines directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-STEP SETUP */}
      <section className="py-20 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Simple three-step setup</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SETUP_STEPS.map((s) => (
              <div key={s.num} className="rounded-3xl bg-white border border-purple-100 p-7">
                <span className="font-mono text-xs font-bold text-[#A855F7] block mb-3">STEP {s.num}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
