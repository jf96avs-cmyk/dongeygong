interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  label,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      {label && (
        <span
          className={`inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full border ${
            light
              ? "text-[#0EA5A4] border-[#0EA5A4]/30 bg-[#0EA5A4]/10"
              : "text-[#2563EB] border-[#2563EB]/20 bg-[#EFF6FF]"
          }`}
        >
          {label}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl font-bold tracking-tight leading-tight ${
          light ? "text-white" : "text-[#0F172A]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base sm:text-lg max-w-2xl leading-relaxed ${
            light ? "text-slate-300" : "text-[#475569]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
