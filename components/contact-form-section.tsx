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

type FormStatus = "idle" | "submitting" | "success" | "error";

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
    // TODO: Replace with your form submission endpoint (e.g. HubSpot, Resend, or Formspree)
    // Example: await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) })
    await new Promise((r) => setTimeout(r, 1000)); // Simulated delay
    setStatus("success");
  };

  return (
    <section id="get-started" className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — context */}
          <div className="flex flex-col gap-6">
            <SectionHeading
              label="Get Started"
              title="Not Ready to Pay Today? Let's Talk."
              subtitle="Fill out the form and we'll follow up within one business day. No pressure, no sales pitch — just a straight conversation about whether Callexio is a fit."
              align="left"
            />

            <ul className="flex flex-col gap-3">
              {[
                "We'll review your business and call volume",
                "Walk you through the setup process",
                "Answer any questions about how it works",
                "Give you an honest assessment of expected ROI",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#475569]">
                  <span className="shrink-0 w-5 h-5 rounded-full bg-[#DCFCE7] border border-[#BBF7D0] flex items-center justify-center mt-0.5">
                    <svg
                      width="10"
                      height="10"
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

            {/* Microcopy */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-soft">
              <p className="text-sm font-semibold text-[#0F172A]">
                Prefer to pay now and get set up today?
              </p>
              <p className="text-sm text-[#475569] mt-1">
                Head back up to the checkout section.{" "}
                <a href="#checkout" className="text-[#2563EB] font-semibold hover:underline">
                  Start for $500 →
                </a>
              </p>
            </div>
          </div>

          {/* Right — form */}
          <div>
            {status === "success" ? (
              <div className="flex flex-col items-center text-center gap-5 p-10 bg-white rounded-2xl border border-[#BBF7D0] shadow-soft">
                <div className="w-16 h-16 rounded-full bg-[#DCFCE7] flex items-center justify-center">
                  <svg
                    width="32"
                    height="32"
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
                  <h3 className="text-xl font-bold text-[#0F172A]">Got it — we'll be in touch.</h3>
                  <p className="text-[#475569] text-sm mt-2 leading-relaxed">
                    Expect a response within one business day. We review every submission personally.
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 bg-white p-7 sm:p-8 rounded-2xl border border-[#E2E8F0] shadow-card"
              >
                {/* Row: Name + Business Name */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs font-semibold text-[#1E293B] uppercase tracking-wide"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Mike Torres"
                      className="px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="businessName"
                      className="text-xs font-semibold text-[#1E293B] uppercase tracking-wide"
                    >
                      Business Name
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      autoComplete="organization"
                      required
                      value={form.businessName}
                      onChange={handleChange}
                      placeholder="Sunnydale HVAC"
                      className="px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold text-[#1E293B] uppercase tracking-wide"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="mike@sunnydaleHVAC.com"
                    className="px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="phone"
                    className="text-xs font-semibold text-[#1E293B] uppercase tracking-wide"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="(555) 000-0000"
                    className="px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-xs font-semibold text-[#1E293B] uppercase tracking-wide"
                  >
                    Anything we should know? <span className="text-slate-400 font-normal normal-case">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="How many calls do you miss per week? What system are you using now?"
                    className="px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#0F172A] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition resize-none"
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
                      <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    "Send My Info — We'll Follow Up"
                  )}
                </Button>

                <p className="text-center text-xs text-[#94A3B8] leading-relaxed">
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
