/**
 * PageHero — dark header used at the top of inner pages
 */
export default function PageHero({ badge, headline, subheadline }) {
  return (
    <section className="pt-36 pb-16 bg-[#1C160E] relative overflow-hidden">
      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8B6914]/40 to-transparent" />
      <div className="absolute -right-20 top-10 w-64 h-64 rounded-full bg-[#8B6914]/5 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {badge && (
          <span className="inline-block text-[#C9A84C] text-xs font-body uppercase tracking-[0.25em] mb-4">
            {badge}
          </span>
        )}
        <h1 className="font-display text-4xl md:text-6xl font-light text-white max-w-3xl leading-tight mb-4">
          {headline}
        </h1>
        {subheadline && (
          <p className="text-white/50 font-body text-base md:text-lg max-w-xl leading-relaxed">
            {subheadline}
          </p>
        )}
      </div>
    </section>
  );
}
