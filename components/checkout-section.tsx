"use client";

import { Button } from "@/components/ui/button";
import { PRICING } from "@/lib/constants";

export function CheckoutSection() {
  const handleCheckout = () => {
    // TODO: Replace with Stripe Payment Link or Stripe Checkout session
    // Example: window.location.href = "https://buy.stripe.com/your-payment-link";
    alert(
      "Connect this button to your Stripe Payment Link or Stripe Checkout session.\n\nSetup fee: $500\nThen $297/month recurring."
    );
  };

  return (
    <section id="checkout" className="py-20 sm:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F172A] rounded-3xl overflow-hidden shadow-elevated border border-white/10">
          <div className="grid sm:grid-cols-2">
            {/* Left — context */}
            <div className="p-8 sm:p-10 flex flex-col gap-6 border-b sm:border-b-0 sm:border-r border-white/10">
              <div>
                <span className="text-xs font-semibold text-[#0EA5A4] uppercase tracking-widest">
                  Ready to start?
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  Pay today, go live within 24 hours.
                </h2>
                <p className="mt-3 text-slate-400 text-sm leading-relaxed">
                  This is for businesses that are ready to stop losing jobs to voicemail. Pay the setup fee now and we&apos;ll get Callexio running on your account today.
                </p>
              </div>

              <ul className="flex flex-col gap-3">
                {[
                  "One-time $500 setup fee charged today",
                  "Card securely stored via Stripe",
                  "$297/month subscription starts immediately",
                  "Recurring monthly unless you cancel",
                  "Cancel anytime — no fees, no contracts",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0EA5A4"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 mt-0.5"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Trust signals */}
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Secured by Stripe
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  256-bit SSL
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  Cancel anytime
                </div>
              </div>
            </div>

            {/* Right — checkout */}
            <div className="p-8 sm:p-10 flex flex-col gap-6 bg-white/5">
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                  Order Summary
                </p>
                <div className="mt-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between py-3 border-b border-white/10">
                    <span className="text-sm text-slate-300">Setup fee (one-time)</span>
                    <span className="text-sm font-bold text-white">{PRICING.setupLabel}</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-white/10">
                    <span className="text-sm text-slate-300">Monthly subscription</span>
                    <span className="text-sm font-bold text-white">{PRICING.monthlyLabel}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-semibold text-white">Due today</span>
                    <span className="text-xl font-extrabold text-[#2563EB]">{PRICING.setupLabel}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleCheckout}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                  Pay ${PRICING.setupFee} — Get Started
                </Button>
                <p className="text-center text-xs text-slate-500 leading-relaxed">
                  By completing checkout you agree to our{" "}
                  <a href="/terms" className="text-slate-400 underline hover:text-white transition-colors">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" className="text-slate-400 underline hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                  . Recurring billing of $297/mo begins immediately and continues until canceled.
                </p>
              </div>

              <div className="flex items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <p className="text-xs text-slate-400">
                  Prefer to talk first?{" "}
                  <a href="#get-started" className="text-[#2563EB] font-semibold hover:underline">
                    Fill out the contact form below
                  </a>{" "}
                  and we&apos;ll reach out within 1 business day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
