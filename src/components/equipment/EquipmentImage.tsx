import { useState } from 'react';
import { Wrench } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface EquipmentImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  priority?: boolean;
}

export function EquipmentImage({
  src,
  alt,
  title,
  className,
  priority = false,
}: EquipmentImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex h-full w-full flex-col items-center justify-center gap-2 bg-[#EAE5DA] p-6 text-center text-[#4B525B]',
          className
        )}
      >
        <Wrench className="h-8 w-8 text-[#D95D14]" aria-hidden="true" />
        <span className="text-xs font-semibold text-[#14171A]">{title}</span>
        <span className="text-[11px] text-[#4B525B]">Pratinjau gambar tidak tersedia</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={cn('h-full w-full object-cover', className)}
    />
  );
}
