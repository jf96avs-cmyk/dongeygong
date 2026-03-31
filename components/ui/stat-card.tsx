interface StatCardProps {
  value: string;
  label: string;
  sublabel?: string;
  accent?: "blue" | "teal" | "gold";
}

const accentMap = {
  blue: {
    text: "text-[#2563EB]",
    bg: "bg-white",
    border: "border-[#BFDBFE]",
    topBar: "bg-[#2563EB]",
    sublabelIcon: "#2563EB",
  },
  teal: {
    text: "text-[#0EA5A4]",
    bg: "bg-white",
    border: "border-[#6EE7E7]",
    topBar: "bg-[#0EA5A4]",
    sublabelIcon: "#0EA5A4",
  },
  gold: {
    text: "text-[#CA8A04]",
    bg: "bg-white",
    border: "border-[#FCD34D]",
    topBar: "bg-[#EAB308]",
    sublabelIcon: "#CA8A04",
  },
};

export function StatCard({ value, label, sublabel, accent = "blue" }: StatCardProps) {
  const a = accentMap[accent];

  return (
    <div
      className={`relative flex flex-col gap-3 pt-5 pb-6 px-6 rounded-2xl border ${a.border} ${a.bg} overflow-hidden
        shadow-[0_2px_8px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.03)]
        hover:shadow-[0_6px_20px_rgba(0,0,0,0.10)] hover:-translate-y-0.5
        transition-all duration-200`}
    >
      {/* Top accent bar */}
      <div className={`absolute top-0 left-0 right-0 h-[3px] ${a.topBar}`} />

      <span
        className={`text-[2.25rem] sm:text-[2.5rem] font-extrabold tracking-[-0.03em] leading-none ${a.text}`}
      >
        {value}
      </span>

      <div className="flex flex-col gap-1">
        <span className="text-[0.9375rem] font-semibold text-[#0F172A] leading-snug tracking-[-0.01em]">
          {label}
        </span>
        {sublabel && (
          <span className="text-[0.8125rem] text-[#64748B] leading-relaxed">{sublabel}</span>
        )}
      </div>
    </div>
  );
}
