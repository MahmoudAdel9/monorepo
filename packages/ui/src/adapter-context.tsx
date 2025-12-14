"use client";

import React, { createContext, useContext, ReactNode } from "react";
import type { AdapterConfig, ImageAdapterProps } from "./types";

// Default image component (standard HTML img)
const DefaultImage: React.FC<ImageAdapterProps> = ({
  src,
  alt,
  width,
  height,
  fill,
  className,
  style,
}) => {
  const imgStyle: React.CSSProperties = fill
    ? {
        position: "absolute",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        ...style,
      }
    : style || {};

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={imgStyle}
    />
  );
};

// Default adapter config
const defaultConfig: AdapterConfig = {
  Image: DefaultImage,
  fontClassName: "",
};

const AdapterContext = createContext<AdapterConfig>(defaultConfig);

export interface AdapterProviderProps {
  children: ReactNode;
  config: Partial<AdapterConfig>;
}

/**
 * Provider to inject framework-specific components (e.g., next/image)
 */
export const AdapterProvider: React.FC<AdapterProviderProps> = ({
  children,
  config,
}) => {
  const mergedConfig: AdapterConfig = {
    ...defaultConfig,
    ...config,
  };

  return (
    <AdapterContext.Provider value={mergedConfig}>
      {children}
    </AdapterContext.Provider>
  );
};

/**
 * Hook to access adapter components
 */
export const useAdapter = (): AdapterConfig => {
  return useContext(AdapterContext);
};

/**
 * HOC to inject adapter props into a component
 */
export function withAdapter<P extends object>(
  Component: React.ComponentType<P & { adapter: AdapterConfig }>
): React.FC<P> {
  return function WithAdapterComponent(props: P) {
    const adapter = useAdapter();
    return <Component {...props} adapter={adapter} />;
  };
}
