import { SectionHeading } from "@/components/ui/section-heading";
import { StatCard } from "@/components/ui/stat-card";
import { ROI_STATS } from "@/lib/constants";

const ACCENTS = ["blue", "teal", "gold"] as const;

export function RoiSection() {
  return (
    <section id="roi" className="py-20 sm:py-28 gradient-mesh">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12">
          <SectionHeading
            label="The Numbers"
            title="See the ROI"
            subtitle="The math is simple. One recovered job pays for Callexio many times over. Every month."
            light
          />

          <div className="grid sm:grid-cols-3 gap-6">
            {ROI_STATS.map((stat, i) => (
              <StatCard
                key={stat.label}
                value={stat.value}
                label={stat.label}
                sublabel={stat.sublabel}
                accent={ACCENTS[i]}
              />
            ))}
          </div>

          {/* ROI math callout */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
            <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="flex flex-col gap-1">
                <span className="text-xs text-slate-400 uppercase tracking-wide font-semibold">Monthly investment</span>
                <span className="text-2xl font-extrabold text-white">$297</span>
                <span className="text-sm text-slate-400">Recurring subscription</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-slate-400 uppercase tracking-wide font-semibold">One recovered job</span>
                <span className="text-2xl font-extrabold text-[#0EA5A4]">$1,200+</span>
                <span className="text-sm text-slate-400">Average service ticket</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-slate-400 uppercase tracking-wide font-semibold">Net return</span>
                <span className="text-2xl font-extrabold text-[#EAB308]">$900+ / job</span>
                <span className="text-sm text-slate-400">After the monthly fee</span>
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-sm text-slate-300 leading-relaxed">
                <strong className="text-white">The break-even threshold is one job.</strong>{" "}
                Most active customers recover 6–12+ jobs per month from calls they would have missed without Callexio. At that rate, the ROI speaks for itself.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
