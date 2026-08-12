import { describe, expect, it } from "vitest";
import {
  assetPaths,
  isPlaceholderAsset,
  isRasterAsset,
  isSvgAsset,
} from "@/lib/assets";

describe("asset helpers", () => {
  it("detects svg and raster assets", () => {
    expect(isSvgAsset("/images/projects/placeholder.svg")).toBe(true);
    expect(isRasterAsset("/images/projects/demo.webp")).toBe(true);
    expect(isRasterAsset("/images/projects/demo.png")).toBe(true);
    expect(isSvgAsset("/images/projects/demo.webp")).toBe(false);
  });

  it("builds conventional project image paths", () => {
    expect(assetPaths.images.projects.forSlug("my-app")).toBe(
      "/images/projects/my-app.webp",
    );
  });

  it("recognizes built-in placeholders", () => {
    expect(isPlaceholderAsset(assetPaths.images.projects.placeholder)).toBe(true);
    expect(isPlaceholderAsset("/images/projects/custom.webp")).toBe(false);
  });
});
