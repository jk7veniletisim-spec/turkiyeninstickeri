import { useState } from "react";
import { Volume2 } from "lucide-react";

interface StickerImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function StickerImage({
  src,
  alt,
  fallbackTitle,
  className = "",
}: StickerImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#122218] via-[#0F1512] to-[#0A0D0B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 text-[#25D366]">
          <Volume2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-semibold text-[#E8F0EB]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
