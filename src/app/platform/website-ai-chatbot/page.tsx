import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Website AI Chatbot for Lead Capture",
  description:
    "Lightweight, custom-trained website AI chatbot that answers product questions, qualifies visitors, and books sales calls 24/7.",
  alternates: {
    canonical: "https://www.growcin.com/platform/website-ai-chatbot/",
  },
}

export default function WebsiteAIChatbotPage() {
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
              On-Site Conversions
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
            Website AI Chatbot for{" "}
            <span className="font-serif-accent italic font-normal text-purple-700">
              Lead Capture
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-slate-600 leading-relaxed mb-10">
            Turn website visitors into high-intent pipeline. Our lightweight, custom-trained widget answers product questions, overcomes objections, and qualifies leads 24/7.
          </p>

          <a
            href="https://forms.gle/36tzEAi9VzfcBD9EA"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
          >
            <span>Deploy Your Chatbot Free</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Built for Fast, High-Intent Lead Capture
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">
                psychology
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Trained on Your USP</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Add your website URL or docs, and the chatbot learns your pricing, service terms, and differentiators in minutes.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">
                calendar_month
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Calendar Booking</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Connects directly with Calendly, Google Calendar, or custom CRM booking links to schedule qualified calls inside the chat.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">
                bolt
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Zero Page Bloat</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Ultra-lightweight script (&lt; 15kb gzip) ensures your Google Core Web Vitals and page speed remain 100% optimal.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
