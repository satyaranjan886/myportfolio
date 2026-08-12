import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  applyTheme,
  cycleThemePreference,
  resolveTheme,
  THEME_STORAGE_KEY,
} from "@/lib/theme";

function mockMatchMedia(matches = false) {
  vi.spyOn(window, "matchMedia").mockReturnValue({
    matches,
    media: "(prefers-color-scheme: dark)",
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  } as MediaQueryList);
}

describe("resolveTheme", () => {
  it("returns explicit light and dark preferences", () => {
    expect(resolveTheme("light", "dark")).toBe("light");
    expect(resolveTheme("dark", "light")).toBe("dark");
  });

  it("falls back to the system theme for system preference", () => {
    expect(resolveTheme("system", "dark")).toBe("dark");
    expect(resolveTheme("system", "light")).toBe("light");
  });
});

describe("applyTheme", () => {
  beforeEach(() => {
    mockMatchMedia(false);
    document.documentElement.className = "";
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.removeAttribute("data-theme-preference");
  });

  it("sets resolved classes and dataset on the document root", () => {
    applyTheme("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(document.documentElement.dataset.themePreference).toBe("dark");
    expect(document.documentElement.style.colorScheme).toBe("dark");
  });
});

describe("cycleThemePreference", () => {
  beforeEach(() => {
    localStorage.clear();
    mockMatchMedia(false);
  });

  it("cycles system → light → dark → system", () => {
    localStorage.setItem(THEME_STORAGE_KEY, "system");
    expect(cycleThemePreference("system")).toBe("light");
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");

    expect(cycleThemePreference("light")).toBe("dark");
    expect(cycleThemePreference("dark")).toBe("system");
  });
});
