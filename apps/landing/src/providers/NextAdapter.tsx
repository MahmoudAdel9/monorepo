"use client";

import { AdapterProvider } from "@landing/ui/client";
import type { ImageAdapterProps } from "@landing/ui/server";
import NextImage from "next/image";
import { ReactNode } from "react";

/**
 * Adapter that wraps the shared UI Image component with Next.js's Image
 * This gives us automatic optimization in production
 */
const NextImageAdapter = ({
  src,
  alt,
  width,
  height,
  fill,
  className,
  style,
  priority,
}: ImageAdapterProps) => {
  // Handle fill mode
  if (fill) {
    return (
      <NextImage
        src={src}
        alt={alt}
        fill
        className={className}
        style={style}
        priority={priority}
        sizes="100vw"
      />
    );
  }

  // Handle explicit dimensions
  return (
    <NextImage
      src={src}
      alt={alt}
      width={width || 800}
      height={height || 600}
      className={className}
      style={style}
      priority={priority}
    />
  );
};

interface NextAdapterProviderProps {
  children: ReactNode;
  fontClassName?: string;
}

export function NextAdapterProvider({
  children,
  fontClassName,
}: NextAdapterProviderProps) {
  return (
    <AdapterProvider
      config={{
        Image: NextImageAdapter,
        fontClassName,
      }}
    >
      {children}
    </AdapterProvider>
  );
}
