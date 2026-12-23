import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Autonomous Email Automation",
  description:
    "Nurture qualified leads with intent-triggered email sequences, CPA threshold alerts, and two-way CRM sync.",
  alternates: {
    canonical: "https://www.growcin.com/platform/email-automation/",
  },
}

export default function EmailAutomationPage() {
  return (
    <div className="flex flex-col w-full overflow-x-clip">
      <section className="relative overflow-hidden pt-36 pb-20 lg:pt-48 lg:pb-28 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_40%,#FBF9FE_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[1100px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.04) 50%, rgba(168,85,247,0) 75%)",
          }}
        />

        <div className="container relative z-10 mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
              Lifecycle Engagement
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
            Autonomous Email{" "}
            <span className="font-serif-accent italic font-normal text-purple-700">
              Automation
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-slate-600 leading-relaxed mb-10">
            Nurture leads captured across Meta and WhatsApp with intelligent email sequences triggered by downstream intent scores and conversion milestones.
          </p>

          <a
            href="https://forms.gle/36tzEAi9VzfcBD9EA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
          >
            <span>Activate Email Flows</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Lifecycle Flows &amp; Alerting
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">
                mark_email_read
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Intent-Triggered Sequences</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Send relevant case studies and follow-up proposals based on specific answers given during WhatsApp and chatbot qualification.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">
                notifications_active
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Executive Alerts</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Receive instant email notifications the moment an ad campaign crosses your CPA threshold or requires a budget rebalance.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">
                hub
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">CRM Synchronization</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Seamless two-way sync with HubSpot, ActiveCampaign, Klaviyo, and custom webhook destinations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
