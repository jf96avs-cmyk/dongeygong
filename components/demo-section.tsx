import { SectionHeading } from "@/components/ui/section-heading";

const DEMO_BULLETS = [
  "How Callexio fires a text the second a call is missed",
  "The lead capture flow that collects contact info automatically",
  "Quote follow-up sequences that re-engage cold leads",
  "Review request timing that maximizes 5-star responses",
  "Your real-time dashboard: recovered revenue, lead status, and activity feed",
];

export function DemoSection() {
  return (
    <section id="demo" className="py-20 sm:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10">
          <SectionHeading
            label="See It In Action"
            title="Watch How Callexio Works"
            subtitle="A 4-minute walkthrough showing exactly how service businesses recover revenue from calls they would have lost."
          />

          {/* Video embed placeholder */}
          <div className="w-full rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-elevated bg-[#0F172A] aspect-video relative group cursor-pointer">
            {/* Thumbnail-style bg */}
            <div className="absolute inset-0 hero-bg opacity-80" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              {/* Play button */}
              <button
                className="w-20 h-20 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] flex items-center justify-center shadow-elevated transition-all duration-200 hover:scale-105 group-hover:shadow-[0_0_40px_rgba(37,99,235,0.4)]"
                onClick={() => {
                  // TODO: Replace with actual video modal or embed
                  alert("Video demo coming soon. Replace this with your Wistia, Loom, or YouTube embed.");
                }}
                aria-label="Play demo video"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="white"
                  className="translate-x-0.5"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>

              <div className="text-center">
                <p className="text-white font-semibold text-lg">Watch the 4-Minute Demo</p>
                <p className="text-slate-400 text-sm mt-1">No signup required</p>
              </div>
            </div>

            {/* Duration badge */}
            <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs font-semibold px-2 py-1 rounded-md">
              4:12
            </div>
          </div>

          {/* What you'll see */}
          <div className="w-full bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] p-6 sm:p-8">
            <p className="text-sm font-semibold text-[#475569] uppercase tracking-wide mb-4">
              What you&apos;ll see in the demo
            </p>
            <ul className="grid sm:grid-cols-2 gap-3">
              {DEMO_BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-sm text-[#1E293B]">
                  <span className="mt-0.5 shrink-0 w-5 h-5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
