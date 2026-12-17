"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ArtifactImageProps {
  src: string;
  alt: string;
  className?: string;
  placeholder?: string;
}

export function ArtifactImage({ src, alt, className, placeholder }: ArtifactImageProps) {
  const [imgSrc, setImgSrc] = useState<string | undefined>(placeholder);

  return (
    <img
      src={imgSrc || src}
      alt={alt}
      className={cn("w-full h-32 md:h-40 object-cover rounded-md shadow-sm", className)}
      onLoad={() => setImgSrc(src)}
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        if (!imgSrc) {
          target.src = placeholder || "/placeholder.png";
        }
      }}
    />
  );
}