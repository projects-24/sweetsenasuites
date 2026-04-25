import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Button — reusable branded button
 * variant: "primary" | "secondary" | "outline" | "ghost"
 * size: "sm" | "md" | "lg"
 */
export default function Button({
  href,
  onClick,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  disabled = false,
  type = "button",
  className = "",
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-body font-medium tracking-wide rounded-full transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed";

  const sizes = {
    sm: "px-5 py-2 text-xs",
    md: "px-7 py-3 text-sm",
    lg: "px-10 py-4 text-sm",
  };

  const variants = {
    primary:
      "bg-[#8B6914] hover:bg-[#C9A84C] text-white shadow-lg hover:shadow-[0_0_20px_rgba(201,168,76,0.35)]",
    secondary:
      "bg-white text-[#8B6914] hover:bg-[#F5EFE0] shadow-xl",
    outline:
      "border border-white/20 hover:border-white/50 hover:bg-white/5 text-white backdrop-blur-sm",
    ghost:
      "border border-[#E8D9BB] hover:border-[#8B6914] text-[#3A3026]",
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
        {arrow && (
          <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
        )}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
      {arrow && (
        <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
      )}
    </button>
  );
}
