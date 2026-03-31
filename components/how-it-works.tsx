import { SectionHeading } from "@/components/ui/section-heading";
import { FeatureCard } from "@/components/ui/feature-card";

const FEATURES = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" strokeDasharray="3 3" />
      </svg>
    ),
    title: "Missed-Call Text Back & Lead Capture",
    description:
      "The moment a call goes unanswered, Callexio sends a personalized text to the caller. The message captures their name, need, and contact info — turning a missed call into a qualified lead on your dashboard.",
    highlight: "Average response time: under 18 seconds.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: "Quote Follow-Up",
    description:
      "Quotes that go cold aren't closed — they're just forgotten. Callexio sends automated follow-up sequences to leads who received a quote but haven't responded, keeping your pipeline moving without manual chasing.",
    highlight: "Re-engage stalled quotes on autopilot.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: "Review Requests",
    description:
      "After a job closes, Callexio sends a review request at the right time — when satisfaction is highest. Happy customers get routed to Google. You build your reputation while focusing on the next job.",
    highlight: "4.9★ average for active Callexio users.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <SectionHeading
              label="The Revenue Recovery System"
              title="How Callexio Helps"
              align="left"
            />
            <p className="text-sm text-[#475569] max-w-xs leading-relaxed sm:text-right">
              All three systems run in the background — no extra work on your team.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                highlight={feature.highlight}
              />
            ))}
          </div>

          {/* Process flow */}
          <div className="bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#475569] uppercase tracking-wide mb-6">
              How it flows
            </p>
            <div className="grid sm:grid-cols-5 gap-4 items-center">
              {[
                { step: "Call Missed", icon: "📵" },
                null,
                { step: "Text Fires in Seconds", icon: "💬" },
                null,
                { step: "Lead Captured", icon: "✅" },
              ].map((item, i) =>
                item === null ? (
                  <div key={i} className="hidden sm:flex justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </div>
                ) : (
                  <div key={i} className="flex flex-col items-center gap-2 text-center">
                    <div className="w-12 h-12 rounded-xl bg-white border border-[#E2E8F0] shadow-soft flex items-center justify-center text-2xl">
                      {item.icon}
                    </div>
                    <span className="text-xs font-semibold text-[#1E293B]">{item.step}</span>
                  </div>
                )
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row gap-2 sm:gap-6">
              {[
                { label: "Quote sent →", sublabel: "follow-up fires automatically" },
                { label: "Job complete →", sublabel: "review request goes out" },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-2 text-sm text-[#475569]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span>
                    <strong className="text-[#0F172A]">{row.label}</strong> {row.sublabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
