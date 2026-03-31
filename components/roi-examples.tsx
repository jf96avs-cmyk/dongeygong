import React from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ROI_EXAMPLES } from "@/lib/constants";

const icons: Record<string, React.ReactNode> = {
  HVAC: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  ),
  Plumbing: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  Electrical: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
};

const cardColors = {
  blue: {
    iconBg: "bg-[#EFF6FF]",
    iconText: "text-[#2563EB]",
    badge: "bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]",
    recovered: "text-[#2563EB]",
    border: "border-[#BFDBFE] hover:border-[#93C5FD]",
  },
  teal: {
    iconBg: "bg-[#F0FFFE]",
    iconText: "text-[#0EA5A4]",
    badge: "bg-[#F0FFFE] text-[#0EA5A4] border-[#99F6E4]",
    recovered: "text-[#0EA5A4]",
    border: "border-[#99F6E4] hover:border-[#5EEAD4]",
  },
  gold: {
    iconBg: "bg-[#FEFCE8]",
    iconText: "text-[#CA8A04]",
    badge: "bg-[#FEFCE8] text-[#CA8A04] border-[#FDE68A]",
    recovered: "text-[#CA8A04]",
    border: "border-[#FDE68A] hover:border-[#FCD34D]",
  },
};

export function RoiExamples() {
  return (
    <section className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          <SectionHeading
            label="Real Scenarios"
            title="What This Could Mean for Your Business"
            subtitle="These aren't edge cases. They're the kind of situations that happen every week at service businesses across the country."
          />

          <div className="grid sm:grid-cols-3 gap-6">
            {ROI_EXAMPLES.map((example) => {
              const c = cardColors[example.color as keyof typeof cardColors];
              return (
                <div
                  key={example.industry}
                  className={`flex flex-col gap-5 p-6 sm:p-7 bg-white rounded-2xl border ${c.border} shadow-soft hover:shadow-card transition-all duration-200`}
                >
                  {/* Header */}
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl ${c.iconBg} ${c.iconText} flex items-center justify-center`}>
                      {icons[example.industry]}
                    </div>
                    <span className={`text-xs font-semibold border px-2.5 py-1 rounded-full ${c.badge}`}>
                      {example.industry}
                    </span>
                  </div>

                  {/* Scenario */}
                  <p className="text-sm text-[#475569] leading-relaxed">{example.scenario}</p>

                  {/* Recovered amount */}
                  <div className="mt-auto pt-4 border-t border-[#F1F5F9]">
                    <div className="flex items-baseline gap-1.5">
                      <span className={`text-3xl font-extrabold ${c.recovered}`}>{example.recovered}</span>
                      <span className="text-sm text-[#475569] font-medium">{example.period}</span>
                    </div>
                    <p className="text-xs text-[#94A3B8] mt-0.5">Estimated recovered revenue</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Disclaimer / footnote */}
          <p className="text-center text-xs text-[#94A3B8] leading-relaxed max-w-lg mx-auto">
            Results vary by business size, call volume, and market. These examples illustrate realistic scenarios based on average service industry ticket values. Individual results may differ.
          </p>
        </div>
      </div>
    </section>
  );
}
