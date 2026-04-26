'use client';

/**
 * Logo — renders /logo.png with a text fallback if image fails
 * invert: true for dark backgrounds (makes white logo)
 */
export default function Logo({ height = "h-12", invert = false }) {
  return (
    <span className="flex items-center">
      <img
        src="/logo.png"
        alt="SweetSena Suites Logo"
        className={`${height} w-auto object-contain ${invert ? "brightness-0 invert" : ""}`}
        onError={(e) => {
          e.target.style.display = "none";
          const fallback = e.target.nextElementSibling;
          if (fallback) fallback.style.display = "flex";
        }}
      />
      <span className="hidden flex-col leading-none" style={{ display: "none" }}>
        <span className="font-display text-2xl font-light text-white tracking-wide">SweetSena</span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9A84C] font-body font-medium">Suites</span>
      </span>
    </span>
  );
}
