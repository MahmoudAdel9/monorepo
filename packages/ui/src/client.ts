"use client";

// Client-only exports (components that use hooks/context)
export * from "./components";
export { AdapterProvider, useAdapter, withAdapter } from "./adapter-context";
export type { AdapterProviderProps } from "./adapter-context";

