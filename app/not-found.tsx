import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#1C160E] flex items-center justify-center text-center px-4">
      <div>
        <p className="text-[#8B6914] text-xs font-body uppercase tracking-[0.3em] mb-4">404</p>
        <h1 className="font-display text-5xl md:text-7xl font-light text-white mb-6">Page Not Found</h1>
        <p className="text-white/40 font-body mb-10 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back home.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#8B6914] hover:bg-[#C9A84C] text-white font-body font-medium text-sm rounded-full transition-all duration-300"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
