import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Documentation — Growcin Setup & Platform Guide",
  description:
    "Step-by-step Growcin documentation covering read-only Meta Ads connection, reading three-part briefs, opt-in CPA guardrails, WhatsApp flows, and access revocation.",
  alternates: { canonical: "https://www.growcin.com/docs/" },
}

const DOC_SECTIONS = [
  {
    id: "connect",
    title: "1. Connecting a Meta Ad Account (Read-Only)",
    body: "Start with read-only analyst access. Growcin reads 30 days of historical campaign, ad set, ad, placement, and hourly spend data to compute rolling baselines without requesting budget-editing or publishing scopes.",
  },
  {
    id: "briefs",
    title: "2. Reading Three-Part Decision Briefs",
    body: "Every surfaced warning contains three fields: (1) What shifted — the exact metric and timeframe, (2) Likely driver — frequency, hook hold, overlap, or tracking evidence, and (3) Recommended move — one focused edit for your buyer to review inside Ads Manager.",
  },
  {
    id: "guardrails",
    title: "3. Enabling Opt-In CPA Guardrails (Starter & Agency)",
    body: "Guardrails are disabled by default. On Starter and Agency plans, you can define a maximum cost per lead per ad set. If performance crosses that limit under active rules, Growcin pauses the affected set and writes a timestamped audit log entry.",
  },
  {
    id: "messaging",
    title: "4. Optional WhatsApp & Instagram Lead Flows (Agency+)",
    body: "Messaging qualification runs separately from ad monitoring. Connect your approved WhatsApp number or Instagram handle, configure screening questions, and route tagged high-intent inquiries into your shared team inbox.",
  },
  {
    id: "revoke",
    title: "5. Revoking Access & Deleting Data",
    body: "Remove Growcin anytime inside Meta Business Settings → Business Integrations / Apps. Syncing stops immediately. For full workspace data deletion, email support@growcin.com.",
  },
]

export default function DocsPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <section className="relative overflow-hidden pt-36 pb-12 lg:pt-44 lg:pb-14 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_75%,#FFFFFF_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[650px] w-[1000px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.04) 50%, rgba(168,85,247,0) 75%)",
          }}
        />
        <div className="container relative z-10 mx-auto px-6 max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900 mb-6">
            Documentation
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-4">
            Growcin setup &amp; usage guide
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Quick operational docs for connecting accounts, understanding alert logic, setting guardrails, and managing permissions.
          </p>
        </div>
      </section>

      <section className="py-10 pb-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10">
          <aside className="lg:sticky lg:top-24 self-start rounded-2xl bg-[#FAF8FD] border border-purple-100 p-5 space-y-2.5 text-xs font-semibold">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">On this page</p>
            {DOC_SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="block text-slate-600 hover:text-[#7C3AED] transition-colors">
                {s.title}
              </a>
            ))}
            <div className="pt-3 mt-3 border-t border-purple-100 space-y-2">
              <Link href="/help/" className="block text-[#7C3AED] hover:underline">Help Center &rarr;</Link>
              <Link href="/security/" className="block text-[#7C3AED] hover:underline">Security &amp; Trust &rarr;</Link>
            </div>
          </aside>

          <div className="space-y-6">
            {DOC_SECTIONS.map((s) => (
              <div key={s.id} id={s.id} className="scroll-mt-28 rounded-3xl border border-purple-100 bg-[#FAF8FD] p-7">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">{s.title}</h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
