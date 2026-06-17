import type { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon?: ReactNode;
  bgColor: string;
  textColor: string;
}

export default function StatCard({ title, value, subtitle, icon, bgColor, textColor }: StatCardProps) {
  return (
    <div
      className="rounded-2xl p-4 min-w-[140px] h-[120px] flex flex-col shrink-0"
      style={{ backgroundColor: bgColor }}
    >
      {icon && (
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center mb-2"
          style={{ backgroundColor: `${textColor}1A` }}
        >
          <span style={{ color: textColor }}>{icon}</span>
        </div>
      )}
      <p className="text-2xl font-bold leading-none" style={{ color: textColor }}>
        {value}
      </p>
      <p className="text-xs font-semibold mt-0.5 tracking-wide" style={{ color: `${textColor}CC` }}>
        {title}
      </p>
      <p className="text-[11px] mt-0.5" style={{ color: `${textColor}B3` }}>
        {subtitle}
      </p>
    </div>
  );
}
