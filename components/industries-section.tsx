import React from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { INDUSTRIES } from "@/lib/constants";

const icons: Record<string, React.ReactNode> = {
  "HVAC Companies": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  ),
  "Plumbing Companies": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  "Electrical Contractors": (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
};

export function IndustriesSection() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          <SectionHeading
            label="Who It's For"
            title="Built for Service Businesses That Rely on Inbound Calls"
            subtitle="If your business runs on the phone and you can't answer every call, Callexio was built for you."
          />

          <div className="grid sm:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry, i) => {
              const gradients = [
                "from-[#EFF6FF] to-[#DBEAFE]",
                "from-[#F0FFFE] to-[#CCFBF1]",
                "from-[#FEFCE8] to-[#FEF08A]/40",
              ];
              const iconColors = [
                "text-[#2563EB]",
                "text-[#0EA5A4]",
                "text-[#CA8A04]",
              ];
              const borderColors = [
                "border-[#BFDBFE]",
                "border-[#99F6E4]",
                "border-[#FDE68A]",
              ];

              return (
                <div
                  key={industry.name}
                  className={`flex flex-col gap-5 p-6 sm:p-8 rounded-2xl border ${borderColors[i]} bg-gradient-to-br ${gradients[i]} hover:shadow-card transition-all duration-200`}
                >
                  {/* Icon */}
                  <div className={`${iconColors[i]}`}>
                    {icons[industry.name]}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#0F172A]">{industry.name}</h3>

                  {/* Points */}
                  <ul className="flex flex-col gap-2.5">
                    {industry.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-[#475569]">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#16A34A"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="shrink-0 mt-0.5"
                        >
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Bottom callout */}
          <div className="flex flex-col sm:flex-row items-center gap-4 p-6 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0]">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-[#2563EB] flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <div className="text-center sm:text-left">
              <p className="text-sm font-semibold text-[#0F172A]">
                Already serving contractors across HVAC, plumbing, and electrical.
              </p>
              <p className="text-sm text-[#475569] mt-0.5">
                Works with the tools you already use. Onboarding takes less than 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
