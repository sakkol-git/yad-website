import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { MATERIAL_ICONS, materialIcon } from "@/shared/constants/material-icons";

const SRC = join(__dirname, "..");

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return name === "__tests__" ? [] : sourceFiles(path);
    return /\.tsx?$/.test(name) ? [path] : [];
  });
}

/**
 * Icon names a component can show: the text of a `material-symbols-outlined` element (including
 * both sides of a `cond ? "a" : "b"`), and string values given to `icon`-style props or fields.
 */
function usedIcons() {
  const used = new Map<string, string>();
  const name = /^[a-z][a-z0-9_]*$/;
  for (const file of sourceFiles(SRC)) {
    const text = readFileSync(file, "utf8");
    const where = relative(SRC, file);
    for (const [, body] of text.matchAll(/material-symbols-outlined[^>]*>([\s\S]*?)<\//g)) {
      const literal = body.replace(/\{[\s\S]*?\}/g, "").trim();
      if (name.test(literal)) used.set(literal, where);
      for (const [, quoted] of body.matchAll(/\?\s*["']([a-z][a-z0-9_]*)["']\s*:\s*["']/g)) {
        used.set(quoted, where);
      }
      for (const [, quoted] of body.matchAll(/:\s*["']([a-z][a-z0-9_]*)["']\s*\}/g)) {
        used.set(quoted, where);
      }
    }
    for (const [, value] of text.matchAll(
      /\b(?:icon|actionIcon)\s*[:=]\s*\{?\s*["']([a-z][a-z0-9_]*)["']/g,
    )) {
      used.set(value, where);
    }
  }
  return used;
}

describe("Material Symbols subset", () => {
  it("lists every icon the components use", () => {
    const listed = new Set<string>(MATERIAL_ICONS);
    const missing = [...usedIcons()].filter(([icon]) => !listed.has(icon));
    expect(missing.map(([icon, file]) => `${icon} (${file})`)).toEqual([]);
  });

  it("keeps the list sorted and unique, as Google Fonts requires", () => {
    expect([...MATERIAL_ICONS]).toEqual([...new Set(MATERIAL_ICONS)].sort());
  });

  it("falls back for unknown stored icon names", () => {
    expect(materialIcon("handshake", "public")).toBe("handshake");
    expect(materialIcon("not_an_icon", "public")).toBe("public");
    expect(materialIcon(null, "arrow_forward")).toBe("arrow_forward");
  });
});
