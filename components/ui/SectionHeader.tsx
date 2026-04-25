interface SectionHeaderProps {
  badge?: string;
  headline: string;
  subheadline?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeader({
  badge,
  headline,
  subheadline,
  align = "center",
  light = false,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";
  const textColor = light ? "text-white" : "text-[#1C160E]";
  const subColor = light ? "text-white/60" : "text-[#3A3026]/60";
  const badgeColor = light ? "text-[#C9A84C]" : "text-[#8B6914]";

  return (
    <div className={`flex flex-col ${alignClass} mb-14`}>
      {badge && (
        <span className={`text-xs uppercase tracking-[0.25em] font-body font-medium ${badgeColor} mb-3`}>
          {badge}
        </span>
      )}
      <h2 className={`font-display text-4xl md:text-5xl font-light ${textColor} max-w-2xl`}>
        {headline}
      </h2>
      {align === "center" && <div className="w-12 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] my-5" />}
      {align === "left" && <div className="w-12 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] my-5" />}
      {subheadline && (
        <p className={`font-body text-base md:text-lg ${subColor} max-w-xl leading-relaxed`}>
          {subheadline}
        </p>
      )}
    </div>
  );
}
