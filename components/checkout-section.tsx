"use client";

import { Button } from "@/components/ui/button";
import { PRICING } from "@/lib/constants";

const CheckItem = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2.5 text-[0.875rem] text-slate-300">
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0EA5A4"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 mt-[2px]"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
    {children}
  </li>
);

const TrustBadge = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <div className="flex items-center gap-1.5 text-[0.75rem] text-slate-400">
    {icon}
    {label}
  </div>
);

export function CheckoutSection() {
  const handleCheckout = () => {
    // TODO: Replace with your Stripe Payment Link
    // window.location.href = "https://buy.stripe.com/your-link";
    alert(
      "Connect this to your Stripe Payment Link.\n\nCharge: $500 setup fee + $297/month recurring."
    );
  };

  return (
    <section id="checkout" className="py-20 sm:py-28 bg-white">
      <div className="max-w-[860px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="bg-[#0C1525] rounded-3xl overflow-hidden border border-white/[0.08]"
          style={{
            boxShadow: "0 24px 64px rgba(0,0,0,0.25), 0 4px 16px rgba(0,0,0,0.15)",
          }}
        >
          <div className="grid sm:grid-cols-2">
            {/* ── Left: context ── */}
            <div
              className="p-8 sm:p-10 flex flex-col gap-6
                border-b sm:border-b-0 sm:border-r border-white/[0.07]"
            >
              <div>
                <span className="text-[11px] font-semibold text-[#0EA5A4] uppercase tracking-[0.09em]">
                  Ready to start?
                </span>
                <h2
                  className="mt-3 text-[1.625rem] sm:text-[1.875rem] font-extrabold text-white
                    leading-tight tracking-[-0.025em]"
                >
                  Pay today.
                  <br />
                  Go live within 24 hours.
                </h2>
                <p className="mt-3 text-[0.875rem] text-slate-400 leading-relaxed">
                  Pay the setup fee now and we&apos;ll get Callexio running on your account today.
                  No waiting, no slow onboarding.
                </p>
              </div>

              <ul className="flex flex-col gap-2.5">
                <CheckItem>One-time $500 setup fee charged today</CheckItem>
                <CheckItem>Card securely stored via Stripe</CheckItem>
                <CheckItem>$297/month subscription starts immediately</CheckItem>
                <CheckItem>Recurring monthly — cancel anytime</CheckItem>
                <CheckItem>No cancellation fees, no contracts</CheckItem>
              </ul>

              <div className="flex flex-wrap gap-3 pt-1">
                <TrustBadge
                  icon={
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  }
                  label="Secured by Stripe"
                />
                <TrustBadge
                  icon={
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  }
                  label="256-bit SSL"
                />
                <TrustBadge
                  icon={
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  }
                  label="Cancel anytime"
                />
              </div>
            </div>

            {/* ── Right: order summary + CTA ── */}
            <div className="p-8 sm:p-10 flex flex-col gap-7 bg-white/[0.03]">
              {/* Order summary */}
              <div>
                <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-[0.09em] mb-4">
                  Order Summary
                </p>
                <div className="flex flex-col">
                  <div className="flex items-center justify-between py-3.5 border-b border-white/[0.07]">
                    <div>
                      <span className="text-[0.875rem] text-slate-200 font-medium">Setup fee</span>
                      <span className="ml-2 text-[11px] text-slate-500 font-medium">(one-time)</span>
                    </div>
                    <span className="text-[0.9375rem] font-bold text-white">{PRICING.setupLabel}</span>
                  </div>
                  <div className="flex items-center justify-between py-3.5 border-b border-white/[0.07]">
                    <div>
                      <span className="text-[0.875rem] text-slate-200 font-medium">Subscription</span>
                      <span className="ml-2 text-[11px] text-slate-500 font-medium">(recurring)</span>
                    </div>
                    <span className="text-[0.9375rem] font-bold text-white">{PRICING.monthlyLabel}</span>
                  </div>
                  <div className="flex items-center justify-between pt-4">
                    <span className="text-[0.9375rem] font-semibold text-white">Due today</span>
                    <span
                      className="text-[1.375rem] font-extrabold text-[#2563EB] tracking-[-0.02em]"
                    >
                      {PRICING.setupLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* CTA + legal */}
              <div className="flex flex-col gap-3">
                <Button variant="primary" size="lg" fullWidth onClick={handleCheckout}>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <rect x="1" y="4" width="22" height="16" rx="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                  Pay ${PRICING.setupFee} — Start Today
                </Button>
                <p className="text-center text-[0.75rem] text-slate-500 leading-relaxed">
                  By paying you agree to our{" "}
                  <a href="/terms" className="text-slate-400 underline hover:text-white transition-colors">
                    Terms
                  </a>{" "}
                  &{" "}
                  <a href="/privacy" className="text-slate-400 underline hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                  . $297/month recurring billing starts immediately and continues until you cancel.
                </p>
              </div>

              {/* Prefer to talk first */}
              <div
                className="flex items-start gap-2.5 p-3.5 bg-white/[0.05] rounded-xl
                  border border-white/[0.08]"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0EA5A4"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="shrink-0 mt-px"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <p className="text-[0.8125rem] text-slate-400">
                  Prefer to talk first?{" "}
                  <a href="#get-started" className="text-[#60A5FA] font-semibold hover:text-white transition-colors">
                    Fill out the form below
                  </a>{" "}
                  and we&apos;ll follow up within one business day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
