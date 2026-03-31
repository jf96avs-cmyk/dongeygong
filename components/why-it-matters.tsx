import { SectionHeading } from "@/components/ui/section-heading";

const PAIN_POINTS = [
  {
    number: "01",
    title: "Missed calls become lost jobs",
    description:
      "The average service business misses 3–6 calls a day. Each one is a potential job. Customers don't leave voicemails. They hang up and dial the next contractor in their search results.",
    variant: "red" as const,
  },
  {
    number: "02",
    title: "Customers call the next company",
    description:
      "Speed wins in service. If you don't respond within minutes, you won't get the job. Your competitor with a faster follow-up system is capturing your leads right now.",
    variant: "orange" as const,
  },
  {
    number: "03",
    title: "Lost jobs mean lost revenue",
    description:
      "At a $1,200 average ticket, missing 3–4 jobs a month is $3,600–$4,800 in lost revenue. That compounds — and doesn't include the lifetime value of repeat customers.",
    variant: "red" as const,
  },
];

const variantStyles = {
  red: {
    numberBg: "bg-red-50",
    numberText: "text-red-400",
    border: "border-red-100",
    bg: "bg-red-50/50",
    iconBg: "bg-red-100",
  },
  orange: {
    numberBg: "bg-orange-50",
    numberText: "text-orange-400",
    border: "border-orange-100",
    bg: "bg-orange-50/50",
    iconBg: "bg-orange-100",
  },
};

export function WhyItMatters() {
  return (
    <section className="py-20 sm:py-28 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          <SectionHeading
            label="The Problem"
            title="Every Missed Call Is a Job for Your Competitor"
            subtitle="Service businesses run on inbound calls. When the phone rings during a job, a commute, or a busy afternoon — most calls go unanswered. Those callers don't wait."
          />

          <div className="grid sm:grid-cols-3 gap-5">
            {PAIN_POINTS.map((point) => {
              const s = variantStyles[point.variant];
              return (
                <div
                  key={point.number}
                  className={`flex flex-col gap-4 p-6 sm:p-7 rounded-2xl border ${s.border} ${s.bg}
                    shadow-[0_1px_3px_rgba(0,0,0,0.04)]`}
                >
                  {/* Number + icon row */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[11px] font-bold tabular-nums tracking-widest ${s.numberText} ${s.numberBg} px-2 py-1 rounded-md`}
                    >
                      {point.number}
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="text-[1rem] font-bold text-[#0F172A] leading-snug tracking-[-0.01em]">
                      {point.title}
                    </h3>
                    <p className="text-[0.875rem] text-[#475569] leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Reframe callout — the solution hint */}
          <div
            className="bg-[#0F172A] rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center gap-4"
          >
            <div
              className="w-10 h-10 shrink-0 rounded-xl bg-[#2563EB] flex items-center justify-center
                shadow-[0_2px_8px_rgba(37,99,235,0.4)]"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-white text-[1rem] leading-snug">
                The fix isn&apos;t answering every call yourself.
              </p>
              <p className="text-slate-400 text-[0.875rem] mt-1.5 leading-relaxed">
                You&apos;re running a business, not a call center. The fix is a system that
                responds within seconds of a missed call — before your customer has even found
                another contractor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
