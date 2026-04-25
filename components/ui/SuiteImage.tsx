'use client';

interface SuiteImageProps {
  src: string;
  alt: string;
  fallbackSrc: string;
}

export default function SuiteImage({ src, alt, fallbackSrc }: SuiteImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover"
      onError={(e) => {
        (e.target as HTMLImageElement).src = fallbackSrc;
      }}
    />
  );
}
