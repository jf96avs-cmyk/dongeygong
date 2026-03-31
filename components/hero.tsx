import { Button } from "@/components/ui/button";
import { ProductMockup } from "@/components/product-mockup";

const TRUST_BADGES = [
  { text: "No long-term contract" },
  { text: "Cancel anytime" },
  { text: "Built for service businesses" },
];

export function Hero() {
  return (
    <section className="relative hero-bg grid-overlay overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-28">
      {/* Decorative rings — subtle, stay behind content */}
      <div className="pointer-events-none absolute -top-48 -right-48 w-[700px] h-[700px] rounded-full border border-white/[0.04]" />
      <div className="pointer-events-none absolute -top-24 -right-24 w-[460px] h-[460px] rounded-full border border-white/[0.04]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* ─── Left: copy ──────────────────────────────── */}
          <div className="flex flex-col gap-7">

            {/* Category label */}
            <div className="inline-flex">
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.09em]
                  text-[#0EA5A4] border border-[#0EA5A4]/25 bg-[#0EA5A4]/10 px-3 py-1.5 rounded-full"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5A4] pulse-dot" />
                Revenue Recovery System
              </span>
            </div>

            {/* Headline */}
            <div className="flex flex-col gap-3">
              <h1
                className="text-[2.5rem] sm:text-[3.25rem] lg:text-[3.5rem] font-extrabold text-white
                  leading-[1.07] tracking-[-0.03em]"
              >
                Turn Missed Calls
                <br />
                <span className="text-[#2563EB]">Into Jobs</span>
              </h1>
              <p className="text-[1.0625rem] sm:text-[1.125rem] text-slate-300 leading-[1.7] max-w-[480px]">
                Callexio helps service businesses recover lost revenue with missed-call text back,
                lead capture, quote follow-up, and review requests — running in the background
                while you work.
              </p>
            </div>

            {/* CTA group */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button as="a" href="#demo" variant="primary" size="lg">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="opacity-90"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Demo
              </Button>
              <Button as="a" href="#roi" variant="ghost" size="lg">
                See the ROI
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-x-1 gap-y-2 pt-1">
              {TRUST_BADGES.map((badge, i) => (
                <div key={badge.text} className="flex items-center">
                  {i > 0 && (
                    <span className="w-px h-3 bg-white/20 mr-1 shrink-0" />
                  )}
                  <span className="flex items-center gap-1.5 text-[0.8125rem] text-slate-400 px-1">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#16A34A"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {badge.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ─── Right: product mockup ─────────────────── */}
          <div className="w-full lg:pt-4">
            <ProductMockup />
          </div>
        </div>
      </div>

      {/* Gradient fade to page background */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#F8FAFC] to-transparent" />
    </section>
  );
}
