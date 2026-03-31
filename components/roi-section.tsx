import { SectionHeading } from "@/components/ui/section-heading";
import { StatCard } from "@/components/ui/stat-card";
import { ROI_STATS } from "@/lib/constants";

const ACCENTS = ["blue", "teal", "gold"] as const;

export function RoiSection() {
  return (
    <section id="roi" className="py-20 sm:py-28 gradient-mesh relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col gap-12">
          <SectionHeading
            label="The Numbers"
            title="See the ROI"
            subtitle="The math is straightforward. One recovered job pays for Callexio many times over. Every month."
            light
          />

          <div className="grid sm:grid-cols-3 gap-5">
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

          {/* Break-even math panel */}
          <div
            className="rounded-2xl border border-white/[0.08] overflow-hidden"
            style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(8px)" }}
          >
            {/* Top row — three numbers */}
            <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.07]">
              {[
                {
                  label: "Monthly investment",
                  value: "$297",
                  sub: "Recurring subscription",
                  color: "text-white",
                },
                {
                  label: "One recovered job",
                  value: "$1,200+",
                  sub: "Average service ticket",
                  color: "text-[#0EA5A4]",
                },
                {
                  label: "Net return per job",
                  value: "$900+",
                  sub: "After the monthly fee",
                  color: "text-[#EAB308]",
                },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-1.5 p-6 sm:p-7">
                  <span className="text-[11px] text-slate-500 uppercase tracking-[0.08em] font-semibold">
                    {item.label}
                  </span>
                  <span
                    className={`text-[1.75rem] font-extrabold tracking-[-0.03em] leading-none ${item.color}`}
                  >
                    {item.value}
                  </span>
                  <span className="text-[0.8125rem] text-slate-500">{item.sub}</span>
                </div>
              ))}
            </div>

            {/* Bottom — conclusion */}
            <div className="border-t border-white/[0.07] px-6 sm:px-7 py-5">
              <p className="text-[0.9375rem] text-slate-300 leading-relaxed max-w-3xl">
                <strong className="text-white font-semibold">
                  The break-even point is one job per month.
                </strong>{" "}
                Most active customers recover 6–12+ jobs monthly from calls they would have
                missed. At that rate, the ROI is obvious — the only cost is not having it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
