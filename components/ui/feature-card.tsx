import React from "react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight?: string;
  step?: number;
}

export function FeatureCard({ icon, title, description, highlight, step }: FeatureCardProps) {
  return (
    <div
      className="relative flex flex-col gap-5 p-6 sm:p-7 bg-white rounded-2xl
        border border-[#E8EDF3]
        shadow-[0_1px_4px_rgba(0,0,0,0.06),0_0_0_1px_rgba(0,0,0,0.02)]
        hover:shadow-[0_8px_24px_rgba(0,0,0,0.08),0_2px_6px_rgba(0,0,0,0.04)]
        hover:border-[#BFDBFE] hover:-translate-y-0.5
        transition-all duration-200 ease-out group"
    >
      {/* Step number */}
      {step !== undefined && (
        <div className="absolute top-5 right-5 w-6 h-6 rounded-full bg-[#F1F5F9] flex items-center justify-center">
          <span className="text-[10px] font-bold text-[#94A3B8]">{step}</span>
        </div>
      )}

      {/* Icon */}
      <div
        className="w-11 h-11 rounded-xl bg-[#EFF6FF] flex items-center justify-center text-[#2563EB]
          group-hover:bg-[#DBEAFE] group-hover:scale-105
          transition-all duration-200 ease-out"
      >
        {icon}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2">
        <h3 className="text-[1.0625rem] font-bold text-[#0F172A] leading-snug tracking-[-0.015em]">
          {title}
        </h3>
        <p className="text-[0.875rem] text-[#475569] leading-relaxed">{description}</p>
      </div>

      {/* Highlight pill */}
      {highlight && (
        <div className="mt-auto pt-1">
          <span
            className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-[#2563EB]
              bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-1 rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
            {highlight}
          </span>
        </div>
      )}
    </div>
  );
}
