interface StatCardProps {
  value: string;
  label: string;
  sublabel?: string;
  accent?: "blue" | "teal" | "gold";
}

const accentMap = {
  blue: {
    text: "text-[#2563EB]",
    bg: "bg-[#EFF6FF]",
    border: "border-[#BFDBFE]",
  },
  teal: {
    text: "text-[#0EA5A4]",
    bg: "bg-[#F0FFFE]",
    border: "border-[#99F6E4]",
  },
  gold: {
    text: "text-[#CA8A04]",
    bg: "bg-[#FEFCE8]",
    border: "border-[#FDE68A]",
  },
};

export function StatCard({ value, label, sublabel, accent = "blue" }: StatCardProps) {
  const a = accentMap[accent];

  return (
    <div
      className={`flex flex-col gap-2 p-6 rounded-2xl border ${a.border} ${a.bg} shadow-soft hover:shadow-card transition-shadow duration-200`}
    >
      <span className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${a.text}`}>
        {value}
      </span>
      <span className="text-base font-semibold text-[#0F172A] leading-snug">{label}</span>
      {sublabel && <span className="text-sm text-[#475569] leading-relaxed">{sublabel}</span>}
    </div>
  );
}
