import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#1C160E] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <p className="font-display text-[120px] md:text-[180px] font-light text-[#8B6914]/20 leading-none select-none">
          404
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-light text-white -mt-8 mb-4">
          Page Not Found
        </h1>
        <div className="w-10 h-0.5 bg-gradient-to-r from-[#8B6914] to-[#C9A84C] mx-auto mb-6" />
        <p className="text-white/50 font-body text-sm leading-relaxed mb-10">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back somewhere comfortable.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3.5 bg-[#8B6914] hover:bg-[#C9A84C] text-white font-body font-medium text-sm rounded-full transition-all duration-300"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="px-8 py-3.5 border border-white/20 hover:border-white/50 text-white font-body font-medium text-sm rounded-full transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
