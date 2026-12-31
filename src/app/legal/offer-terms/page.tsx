import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Offer Terms",
  description:
    "Terms governing Growcin promotional offers, read-only Meta Ads audits, annual billing, and credits.",
  alternates: { canonical: "https://www.growcin.com/legal/offer-terms/" },
};

export default function OfferTermsPage() {
  return (
    <div className="flex flex-col w-full overflow-x-clip bg-white">
      <section className="pt-36 pb-16 lg:pt-48 lg:pb-20 bg-[#FAF8FD] border-b border-purple-100/60">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-purple-700 block mb-3">
            Promotion Terms
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Offer Terms
          </h1>
          <p className="text-sm text-slate-600">Last updated: September 2026 · Growcin</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-3xl space-y-8 text-slate-700 leading-relaxed text-sm sm:text-base">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">1. Read-Only Meta Ads Audit</h2>
            <p>
              Read-only Meta Ads audits provided by Growcin operate without write access to live campaigns. Scope, turnaround time, and any applicable pricing are governed by your selected plan or written onboarding agreement.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">2. Annual Subscription Billing</h2>
            <p>
              Annual plans are billed as a single upfront payment covering 12 full monthly cycles at the standard published monthly rate for your selected tier, with no included free months unless explicitly provided under a separate written promotional code. Subscriptions renew automatically unless canceled prior to the renewal date.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">3. Promotional Codes &amp; Credits</h2>
            <p>
              Promotional codes, referral discounts, or partner credits cannot be redeemed for cash and must be applied at the time of subscription checkout.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
