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
  const alignClass =
    align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      {label && (
        <span
          className={`inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.08em] px-3 py-1.5 rounded-full border ${
            light
              ? "text-[#0EA5A4] border-[#0EA5A4]/25 bg-[#0EA5A4]/10"
              : "text-[#2563EB] border-[#2563EB]/18 bg-[#EFF6FF]"
          }`}
        >
          {label}
        </span>
      )}
      <h2
        className={`text-[1.75rem] sm:text-[2.25rem] font-extrabold tracking-[-0.025em] leading-[1.15] ${
          light ? "text-white" : "text-[#0F172A]"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base sm:text-[1.0625rem] max-w-xl leading-[1.7] ${
            light ? "text-slate-300" : "text-[#475569]"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
