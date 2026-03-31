import { SectionHeading } from "@/components/ui/section-heading";

const PAIN_POINTS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    ),
    title: "Missed calls become lost jobs",
    description:
      "The average service business misses 3–6 calls a day. Each one is a potential job — gone. Customers don't leave voicemails. They hang up and dial the next contractor.",
    color: "red",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Customers call the next company",
    description:
      "Speed wins in service. If you don't respond in minutes, you don't get the job. Your competitor with a faster follow-up system is capturing your leads right now.",
    color: "orange",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: "Lost jobs mean lost revenue",
    description:
      "At $1,200 average ticket, missing just 3–4 jobs a month is $3,600–$4,800 in lost revenue. That compounds. And it doesn't include the lifetime value of repeat customers.",
    color: "red",
  },
];

const colorMap = {
  red: {
    icon: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-100",
  },
  orange: {
    icon: "text-orange-500",
    bg: "bg-orange-50",
    border: "border-orange-100",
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
            subtitle="Service businesses run on inbound calls. When the phone rings during a job, a commute, or a busy morning — most calls go unanswered. Those callers don't wait."
          />

          <div className="grid sm:grid-cols-3 gap-6">
            {PAIN_POINTS.map((point, i) => {
              const c = colorMap[point.color as keyof typeof colorMap];
              return (
                <div
                  key={i}
                  className={`flex flex-col gap-4 p-6 sm:p-7 rounded-2xl border ${c.border} ${c.bg}`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-white flex items-center justify-center ${c.icon} shadow-soft`}>
                    {point.icon}
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-bold text-[#0F172A]">{point.title}</h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{point.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Connecting line / callout */}
          <div className="bg-[#0F172A] rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-10 h-10 shrink-0 rounded-xl bg-[#2563EB] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-white text-base">
                The fix isn&apos;t answering every call yourself.
              </p>
              <p className="text-slate-300 text-sm mt-1 leading-relaxed">
                You&apos;re running a business, not a call center. The fix is a system that responds the moment a call is missed — before your customer even hangs up.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
