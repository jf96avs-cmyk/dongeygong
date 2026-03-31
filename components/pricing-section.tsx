import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PRICING, MONTHLY_INCLUDES } from "@/lib/constants";

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          <SectionHeading
            label="Pricing"
            title="Simple Pricing"
            subtitle="No long-term contract. Cancel anytime. One setup fee, then a flat monthly rate."
          />

          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto w-full">
            {/* Setup fee card */}
            <div className="flex flex-col gap-5 p-7 bg-white rounded-2xl border border-[#E2E8F0] shadow-soft">
              <div>
                <span className="text-xs font-semibold text-[#475569] uppercase tracking-wide">One-Time</span>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-[#0F172A]">{PRICING.setupLabel}</span>
                  <span className="text-[#475569] text-sm font-medium">setup fee</span>
                </div>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  Paid once at the start. Covers account configuration, integration setup, and onboarding.
                </p>
              </div>

              <ul className="flex flex-col gap-2">
                {[
                  "Full account setup & configuration",
                  "Phone system integration",
                  "Custom text templates",
                  "Dedicated onboarding call",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#1E293B]">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#16A34A"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Monthly card — highlighted */}
            <div className="relative flex flex-col gap-5 p-7 bg-[#0F172A] rounded-2xl border border-[#2563EB]/30 shadow-elevated">
              {/* Recommended badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="text-xs font-bold text-white bg-[#2563EB] px-3 py-1 rounded-full shadow">
                  Monthly Subscription
                </span>
              </div>

              <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Recurring</span>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-white">{PRICING.monthlyLabel}</span>
                </div>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  Billed monthly to the card on file. Cancel anytime — no cancellation fees, no contracts.
                </p>
              </div>

              <ul className="flex flex-col gap-2">
                {MONTHLY_INCLUDES.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-200">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0EA5A4"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              <Button as="a" href="#checkout" variant="primary" size="lg" fullWidth>
                Get Started — Pay Today
              </Button>
            </div>
          </div>

          {/* Billing transparency notice */}
          <div className="max-w-3xl mx-auto w-full bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 shrink-0 rounded-lg bg-[#FEF9C3] flex items-center justify-center">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#CA8A04" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">How billing works</p>
                <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                  You pay the $500 setup fee today. Your card is securely stored via Stripe. The $297/month subscription begins immediately and renews on the same date each month using the same payment method — unless you cancel first. No surprises.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
