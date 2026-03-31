import { Button } from "@/components/ui/button";
import { ProductMockup } from "@/components/product-mockup";

const TRUST_BADGES = [
  "No long-term contract",
  "Cancel anytime",
  "Built for service businesses",
];

export function Hero() {
  return (
    <section className="relative hero-bg grid-overlay overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
      {/* Decorative ring */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full border border-white/5" />
      <div className="pointer-events-none absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full border border-white/5" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — copy */}
          <div className="flex flex-col gap-6">
            {/* Label */}
            <div className="inline-flex">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0EA5A4] border border-[#0EA5A4]/30 bg-[#0EA5A4]/10 px-3 py-1 rounded-full">
                Revenue Recovery System
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
              Turn Missed Calls
              <br />
              <span className="text-[#2563EB]">Into Jobs</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-lg">
              Callexio helps service businesses recover lost revenue with missed-call text back,
              lead capture, quote follow-up, and review requests — running in the background
              while you work.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button as="a" href="#demo" variant="primary" size="lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Demo
              </Button>
              <Button as="a" href="#roi" variant="ghost" size="lg">
                See ROI
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
              {TRUST_BADGES.map((badge) => (
                <div key={badge} className="flex items-center gap-1.5 text-sm text-slate-400">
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
                  {badge}
                </div>
              ))}
            </div>
          </div>

          {/* Right — product mockup */}
          <div className="w-full">
            <ProductMockup />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F8FAFC] to-transparent" />
    </section>
  );
}
