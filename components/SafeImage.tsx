'use client';

import { useEffect, useRef, useState } from 'react';
import { Coffee, Flame, Sparkles, Trees, Tv, UtensilsCrossed } from 'lucide-react';

export type ImageFallbackVariant =
  | 'terrace'
  | 'valet'
  | 'breakfast'
  | 'mains'
  | 'drinks'
  | 'hall'
  | 'lounge'
  | 'match';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackVariant?: ImageFallbackVariant;
  eager?: boolean;
  compact?: boolean;
}

const VARIANT_STYLES: Record<
  ImageFallbackVariant,
  { bg: string; accent: string; ring: string }
> = {
  terrace: {
    bg: 'from-[#0B3B26] via-[#174832] to-[#2B4E39]',
    accent: 'text-[#FFC568]',
    ring: 'border-[#CEFBDD]/25',
  },
  valet: {
    bg: 'from-[#1E4631] via-[#274F3B] to-[#3B4E3F]',
    accent: 'text-[#FFC568]',
    ring: 'border-[#CEFBDD]/25',
  },
  breakfast: {
    bg: 'from-[#EDE5D8] via-[#F6F0E6] to-[#E2D6C3]',
    accent: 'text-[#7F5600]',
    ring: 'border-[#7F5600]/20',
  },
  mains: {
    bg: 'from-[#E9E2D7] via-[#F3ECE2] to-[#DDD5C7]',
    accent: 'text-[#042F1C]',
    ring: 'border-[#042F1C]/15',
  },
  drinks: {
    bg: 'from-[#2A241E] via-[#3E3328] to-[#564636]',
    accent: 'text-[#FFC568]',
    ring: 'border-[#FFC568]/25',
  },
  hall: {
    bg: 'from-[#EFEAE1] via-[#F7F3EC] to-[#E3DCD0]',
    accent: 'text-[#7F5600]',
    ring: 'border-[#7F5600]/20',
  },
  lounge: {
    bg: 'from-[#042F1C] via-[#133D29] to-[#233D2E]',
    accent: 'text-[#FFC568]',
    ring: 'border-[#CEFBDD]/25',
  },
  match: {
    bg: 'from-[#062618] via-[#123B29] to-[#1E4631]',
    accent: 'text-[#FFC568]',
    ring: 'border-[#FFC568]/30',
  },
};

function VariantIcon({
  variant,
  className,
}: {
  variant: ImageFallbackVariant;
  className: string;
}) {
  switch (variant) {
    case 'drinks':
      return <Coffee className={className} aria-hidden="true" />;
    case 'breakfast':
    case 'mains':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'hall':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'lounge':
      return <Flame className={className} aria-hidden="true" />;
    case 'match':
      return <Tv className={className} aria-hidden="true" />;
    case 'terrace':
    case 'valet':
    default:
      return <Trees className={className} aria-hidden="true" />;
  }
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  fallbackVariant = 'terrace',
  eager = false,
  compact = false,
}: SafeImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, [src]);

  if (failed || !src) {
    const style = VARIANT_STYLES[fallbackVariant];
    const isLight =
      fallbackVariant === 'breakfast' ||
      fallbackVariant === 'mains' ||
      fallbackVariant === 'hall';

    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${style.bg} flex flex-col items-center justify-center ${
          compact ? 'p-2' : 'p-6'
        } text-center select-none`}
      >
        {/* Subtle botanical arch motif */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-3 rounded-lg border ${style.ring}`}
        />
        <div
          className={`relative z-10 inline-flex items-center justify-center rounded-full ${
            compact ? 'w-8 h-8' : 'w-12 h-12 mb-2.5'
          } ${isLight ? 'bg-oak-primary/10' : 'bg-white/10'}`}
        >
          <VariantIcon
            variant={fallbackVariant}
            className={`${compact ? 'w-4 h-4' : 'w-6 h-6'} ${style.accent}`}
          />
        </div>
        {!compact && (
          <div className="relative z-10 flex flex-col items-center gap-1 max-w-[240px]">
            <span
              className={`font-headline text-sm md:text-base font-semibold leading-snug ${
                isLight ? 'text-oak-on-surface' : 'text-[#FCF9F4]'
              }`}
            >
              {fallbackLabel ?? alt}
            </span>
            <span
              className={`text-[11px] font-medium tracking-wide ${
                isLight ? 'text-oak-on-surface-variant' : 'text-[#CEFBDD]/80'
              }`}
            >
              The Oak Cafe · Abdali
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
