'use client';

/**
 * SuiteImage — image with fallback src on error
 */
export default function SuiteImage({ src, alt, fallbackSrc, className = "w-full h-full object-cover" }) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        if (fallbackSrc) e.target.src = fallbackSrc;
      }}
    />
  );
}
