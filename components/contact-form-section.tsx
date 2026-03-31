"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

type FormData = {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  message: string;
};

type FormStatus = "idle" | "submitting" | "success";

// Shared input className
const INPUT_CLASS =
  "w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[0.9375rem] text-[#0F172A] " +
  "placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] " +
  "hover:border-[#CBD5E1] transition-all duration-150";

const TEXTAREA_CLASS =
  "w-full px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white text-[0.9375rem] text-[#0F172A] " +
  "placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] " +
  "hover:border-[#CBD5E1] transition-all duration-150 resize-none";

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-[0.875rem] font-semibold text-[#1E293B]">
      {children}
    </label>
  );
}

export function ContactFormSection() {
  const [form, setForm] = useState<FormData>({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // TODO: Replace with your API endpoint — HubSpot, Resend, Formspree, etc.
    // await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
    await new Promise((r) => setTimeout(r, 900));
    setStatus("success");
  };

  return (
    <section id="get-started" className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* ─── Left: context ── */}
          <div className="flex flex-col gap-7">
            <SectionHeading
              label="Get Started"
              title="Not Ready to Pay Today? Let's Talk."
              subtitle="Fill out the form and we'll follow up within one business day. No pressure, no sales pitch."
              align="left"
            />

            <ul className="flex flex-col gap-3">
              {[
                "We'll review your business and call volume",
                "Walk you through what setup looks like",
                "Answer any questions about how it works",
                "Give you an honest read on expected ROI",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.9375rem] text-[#475569]">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-[#DCFCE7] border border-[#BBF7D0] flex items-center justify-center mt-[1px]">
                    <svg
                      width="9"
                      height="9"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#16A34A"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            {/* Redirect to checkout for warm buyers */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
              <p className="text-[0.9375rem] font-semibold text-[#0F172A]">
                Prefer to get started now?
              </p>
              <p className="text-[0.875rem] text-[#475569] mt-1.5 leading-relaxed">
                You can pay the setup fee directly and go live today.{" "}
                <a href="#checkout" className="text-[#2563EB] font-semibold hover:underline">
                  Start for $500 →
                </a>
              </p>
            </div>
          </div>

          {/* ─── Right: form ── */}
          <div>
            {status === "success" ? (
              <div
                className="flex flex-col items-center text-center gap-5 p-10 bg-white
                  rounded-2xl border border-[#BBF7D0]
                  shadow-[0_2px_12px_rgba(22,163,74,0.10)]"
              >
                <div className="w-16 h-16 rounded-full bg-[#DCFCE7] border-4 border-[#BBF7D0] flex items-center justify-center">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#16A34A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[1.25rem] font-bold text-[#0F172A] tracking-[-0.02em]">
                    Got it — we&apos;ll be in touch.
                  </h3>
                  <p className="text-[#475569] text-[0.9375rem] mt-2 leading-relaxed max-w-xs mx-auto">
                    We review every submission personally and respond within one business day.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 bg-white p-7 sm:p-8 rounded-2xl
                  border border-[#E2E8F0]
                  shadow-[0_4px_16px_rgba(0,0,0,0.06),0_1px_4px_rgba(0,0,0,0.04)]"
              >
                {/* Name + Business Name */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name">Your Name</Label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Mike Torres"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="businessName">Business Name</Label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      autoComplete="organization"
                      required
                      value={form.businessName}
                      onChange={handleChange}
                      placeholder="Sunnydale HVAC"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email Address</Label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="mike@sunnydaleHVAC.com"
                    className={INPUT_CLASS}
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                    className={INPUT_CLASS}
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <Label htmlFor="message">
                    Anything we should know?{" "}
                    <span className="text-[#94A3B8] font-normal">(Optional)</span>
                  </Label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How many calls do you miss per week? What system are you on now?"
                    className={TEXTAREA_CLASS}
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? (
                    <>
                      <svg
                        className="animate-spin"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    "Send My Info — We'll Follow Up"
                  )}
                </Button>

                <p className="text-center text-[0.8125rem] text-[#94A3B8] leading-relaxed">
                  We respond within 1 business day. Your info is never sold or shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
