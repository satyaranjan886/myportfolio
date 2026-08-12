export const THEME_STORAGE_KEY = "theme";

export type ThemePreference = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

const THEME_CYCLE: ThemePreference[] = ["system", "light", "dark"];

const themeListeners = new Set<() => void>();

function emitThemeChange() {
  themeListeners.forEach((listener) => listener());
}

export function isThemePreference(value: string | null): value is ThemePreference {
  return value === "light" || value === "dark" || value === "system";
}

export function readThemePreference(): ThemePreference {
  if (typeof window === "undefined") return "system";

  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return isThemePreference(stored) ? stored : "system";
}

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function resolveTheme(
  preference: ThemePreference,
  systemTheme: ResolvedTheme = getSystemTheme(),
): ResolvedTheme {
  if (preference === "light") return "light";
  if (preference === "dark") return "dark";
  return systemTheme;
}

export function applyTheme(preference: ThemePreference) {
  if (typeof document === "undefined") return;

  const resolved = resolveTheme(preference);
  const root = document.documentElement;

  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.style.colorScheme = resolved;
  root.dataset.theme = resolved;
  root.dataset.themePreference = preference;
}

export function setThemePreference(preference: ThemePreference) {
  window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  applyTheme(preference);
  emitThemeChange();
}

export function cycleThemePreference(
  current: ThemePreference = readThemePreference(),
): ThemePreference {
  const next =
    THEME_CYCLE[(THEME_CYCLE.indexOf(current) + 1) % THEME_CYCLE.length];
  setThemePreference(next);
  return next;
}

export function subscribeTheme(listener: () => void) {
  themeListeners.add(listener);

  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) listener();
  };

  window.addEventListener("storage", onStorage);
  return () => {
    themeListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function getThemePreferenceServerSnapshot(): ThemePreference {
  return "system";
}

export function getThemeLabel(preference: ThemePreference): string {
  if (preference === "light") return "Light theme";
  if (preference === "dark") return "Dark theme";
  return "System theme";
}

/**
 * Inline boot script — must stay self-contained (runs before React).
 * Keep in sync with resolve/apply logic above.
 */
export const themeInitScript = `(function(){try{var k="theme";var s=localStorage.getItem(k);var p=s==="light"||s==="dark"||s==="system"?s:"system";var m=window.matchMedia("(prefers-color-scheme: dark)");var t=p==="light"?"light":p==="dark"?"dark":(m.matches?"dark":"light");var e=document.documentElement;e.classList.remove("light","dark");e.classList.add(t);e.style.colorScheme=t;e.dataset.theme=t;e.dataset.themePreference=p;}catch(e){}})();`;
