import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PRICING, MONTHLY_INCLUDES } from "@/lib/constants";

const CheckIcon = ({ color = "#16A34A" }: { color?: string }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0 mt-px"
  >
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10">
          <SectionHeading
            label="Pricing"
            title="Simple Pricing"
            subtitle="One setup fee. One flat monthly rate. No contracts, no surprises."
          />

          {/* Card pair */}
          <div className="grid sm:grid-cols-2 gap-5 relative">
            {/* ── Setup fee card ── */}
            <div
              className="flex flex-col gap-6 p-7 bg-white rounded-2xl border border-[#E2E8F0]
                shadow-[0_1px_4px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.02)]"
            >
              <div>
                <span className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-[0.08em]">
                  One-Time
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-[2.625rem] font-extrabold text-[#0F172A] tracking-[-0.03em] leading-none">
                    {PRICING.setupLabel}
                  </span>
                  <span className="text-[#94A3B8] text-sm font-medium">setup fee</span>
                </div>
                <p className="text-[0.875rem] text-[#475569] mt-3 leading-relaxed">
                  Paid once. Covers full account configuration, phone system integration, and a
                  dedicated onboarding call.
                </p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {[
                  "Full account setup & configuration",
                  "Phone system integration",
                  "Custom text message templates",
                  "Dedicated onboarding call",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.875rem] text-[#1E293B]">
                    <CheckIcon />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-2">
                <Button as="a" href="#checkout" variant="outline" size="md" fullWidth>
                  Pay Setup Fee
                </Button>
              </div>
            </div>

            {/* ── Monthly card — highlighted ── */}
            <div
              className="relative flex flex-col gap-6 p-7 bg-[#0F172A] rounded-2xl
                border border-[#2563EB]/25
                shadow-[0_8px_32px_rgba(37,99,235,0.18),0_2px_8px_rgba(0,0,0,0.2),0_0_0_1px_rgba(37,99,235,0.2)]"
            >
              {/* Floating badge */}
              <div className="absolute -top-3.5 left-6">
                <span
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white
                    bg-[#2563EB] px-3 py-1 rounded-full
                    shadow-[0_2px_8px_rgba(37,99,235,0.5)]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                  Recurring Monthly
                </span>
              </div>

              <div className="mt-1">
                <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-[0.08em]">
                  Per Month
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-[2.625rem] font-extrabold text-white tracking-[-0.03em] leading-none">
                    $297
                  </span>
                  <span className="text-slate-400 text-sm font-medium">/month</span>
                </div>
                <p className="text-[0.875rem] text-slate-400 mt-3 leading-relaxed">
                  Billed monthly to the card used at setup. Cancel anytime — no cancellation fees,
                  no lock-in.
                </p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {MONTHLY_INCLUDES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.875rem] text-slate-200">
                    <CheckIcon color="#0EA5A4" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <Button as="a" href="#checkout" variant="primary" size="lg" fullWidth>
                  Get Started — Pay Today
                </Button>
              </div>
            </div>
          </div>

          {/* Billing transparency */}
          <div className="bg-white rounded-2xl border border-[#E8EDF3] p-5 sm:p-6 flex items-start gap-4
            shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
            <div className="w-9 h-9 shrink-0 rounded-xl bg-[#FEF9C3] border border-[#FDE68A] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#CA8A04" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div>
              <p className="text-[0.875rem] font-semibold text-[#0F172A]">How billing works</p>
              <p className="text-[0.875rem] text-[#475569] mt-1 leading-relaxed">
                You pay the $500 setup fee today. Your card is securely stored via Stripe. The
                $297/month subscription begins immediately and renews on the same calendar date
                each month using that same card — unless you cancel first.{" "}
                <strong className="text-[#0F172A] font-semibold">No surprises, ever.</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
