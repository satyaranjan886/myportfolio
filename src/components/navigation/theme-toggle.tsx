"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  applyTheme,
  cycleThemePreference,
  getThemeLabel,
  getThemePreferenceServerSnapshot,
  readThemePreference,
  subscribeTheme,
  type ThemePreference,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const preference = useSyncExternalStore(
    subscribeTheme,
    readThemePreference,
    getThemePreferenceServerSnapshot,
  );

  useEffect(() => {
    applyTheme(preference);

    if (preference !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [preference]);

  const label = getThemeLabel(preference);
  const Icon =
    preference === "light" ? Sun : preference === "dark" ? Moon : Monitor;

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      aria-label={`Theme: ${label}. Click to change.`}
      title={label}
      className={cn("min-h-11 min-w-11 px-0", className)}
      onClick={() => cycleThemePreference(preference)}
    >
      <Icon className="h-4 w-4 transition-transform duration-200 motion-reduce:transition-none" aria-hidden />
    </Button>
  );
}

export type { ThemePreference };
