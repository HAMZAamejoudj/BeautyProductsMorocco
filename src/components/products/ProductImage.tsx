import Image from "next/image";
import { Leaf } from "lucide-react";

interface ProductImageProps {
  src?: string | null;
  alt: string;
  botanicalName: string;
  hasAuthenticPhoto: boolean;
  pendingLabel: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ProductImage({
  src,
  alt,
  botanicalName,
  hasAuthenticPhoto,
  pendingLabel,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
}: ProductImageProps) {
  if (hasAuthenticPhoto && src) {
    return (
      <div className={`relative overflow-hidden bg-[#ECE5DA] ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden border border-[#DED8CE] bg-[#EDE5D9] p-6 text-center ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#394B40]/20 bg-[#F5EEE6] text-[#394B40]">
        <Leaf className="h-5 w-5" />
      </div>
      <p className="font-serif text-lg font-semibold text-[#292B28]">
        {botanicalName}
      </p>
      <p className="mt-2 max-w-[220px] text-xs leading-relaxed text-[#696B64]">
        {pendingLabel}
      </p>
    </div>
  );
}
