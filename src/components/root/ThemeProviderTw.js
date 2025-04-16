"use client";
import { ThemeProvider } from "next-themes";

export function ThemeProviderTw({ Component, children }) {
  return (
    <ThemeProvider forcedTheme={Component?.theme || undefined}>
      {children}
    </ThemeProvider>
  );
}
