import React from "react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight?: string;
}

export function FeatureCard({ icon, title, description, highlight }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-4 p-6 sm:p-7 bg-white rounded-2xl border border-[#E2E8F0] shadow-soft hover:shadow-card hover:border-[#BFDBFE] transition-all duration-200 group">
      <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] flex items-center justify-center text-[#2563EB] group-hover:bg-[#DBEAFE] transition-colors duration-200">
        {icon}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-bold text-[#0F172A] leading-snug">{title}</h3>
        <p className="text-sm text-[#475569] leading-relaxed">{description}</p>
      </div>
      {highlight && (
        <span className="text-sm font-semibold text-[#2563EB] mt-auto">{highlight}</span>
      )}
    </div>
  );
}
