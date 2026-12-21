import * as fs from "node:fs"
import * as path from "node:path"
import { describe, expect, it } from "vitest"

const root = path.resolve(import.meta.dirname, "..")

type Rgb = readonly [number, number, number]

function parseColor(raw: string): Rgb | undefined {
  const value = raw.trim()
  const hex = value.match(/^#([0-9a-f]{6})$/i)
  if (hex) {
    const n = Number.parseInt(hex[1]!, 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  const hsl = value.match(/^hsl\(\s*([\d.]+)\s+([\d.]+)%\s+([\d.]+)%\s*\)$/i)
  if (hsl) {
    const h = Number(hsl[1]) / 360
    const s = Number(hsl[2]) / 100
    const l = Number(hsl[3]) / 100
    const hue2rgb = (p: number, q: number, t: number) => {
      let tt = t
      if (tt < 0) tt += 1
      if (tt > 1) tt -= 1
      if (tt < 1 / 6) return p + (q - p) * 6 * tt
      if (tt < 1 / 2) return q
      if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6
      return p
    }
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s
    const p = 2 * l - q
    return [
      Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
      Math.round(hue2rgb(p, q, h) * 255),
      Math.round(hue2rgb(p, q, h - 1 / 3) * 255)
    ]
  }
  return undefined
}

function relativeLuminance([r, g, b]: Rgb): number {
  const [rl, gl, bl] = [r, g, b].map((channel) => {
    const s = channel / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * rl! + 0.7152 * gl! + 0.0722 * bl!
}

function contrastRatio(a: string, b: string): number {
  const rgbA = parseColor(a)
  const rgbB = parseColor(b)
  if (rgbA === undefined || rgbB === undefined) {
    throw new Error(`Unsupported color syntax: "${a}" / "${b}"`)
  }
  const l1 = Math.max(relativeLuminance(rgbA), relativeLuminance(rgbB))
  const l2 = Math.min(relativeLuminance(rgbA), relativeLuminance(rgbB))
  return (l1 + 0.05) / (l2 + 0.05)
}

function loadThemeVariants() {
  const css = [
    fs.readFileSync(path.join(root, "src/styles/tokens.css"), "utf8"),
    fs.readFileSync(path.join(root, "src/styles/themes.css"), "utf8")
  ].join("\n")

  const variants: Array<{ readonly name: string; readonly vars: Readonly<Record<string, string>> }> = []
  for (const match of css.matchAll(/([^{}]+)\{([^{}]+)\}/g)) {
    const selector = match[1]!.trim()
    const themeMatch = selector.match(/\[data-theme="([^"]+)"\](\.dark)?/)
    if (!themeMatch) continue
    const name = `${themeMatch[1]}/${themeMatch[2] ? "dark" : "light"}`
    const vars: Record<string, string> = {}
    for (const declaration of match[2]!.split(";")) {
      const pair = declaration.match(/(--[a-z-]+)\s*:\s*(.+)/)
      if (pair) vars[pair[1]!] = pair[2]!.trim()
    }
    const resolve = (key: string): string => {
      const value = vars[key] ?? ""
      const ref = value.match(/^var\((--[a-z-]+)\)$/)
      return ref ? resolve(ref[1]!) : value
    }
    for (const key of Object.keys(vars)) vars[key] = resolve(key)
    variants.push({ name, vars })
  }
  return variants
}

describe("theme WCAG 2.1 AA contrast", () => {
  it("gives every hsl() token explicit % lightness and satisfies AA thresholds across all 32 variants", () => {
    const variants = loadThemeVariants()
    expect(variants).toHaveLength(32)

    const checks: ReadonlyArray<readonly [string, string, string, number]> = [
      ["--input on --background", "--input", "--background", 3.0],
      ["--input on --card", "--input", "--card", 3.0],
      ["--primary-foreground on --primary", "--primary-foreground", "--primary", 4.5],
      ["--brand-foreground on --brand", "--brand-foreground", "--brand", 4.5],
      ["--primary on --background", "--primary", "--background", 4.5],
      ["--primary on --card", "--primary", "--card", 4.5],
      ["--muted-foreground on --muted", "--muted-foreground", "--muted", 4.5],
      ["--ring on --background", "--ring", "--background", 3.0],
      ["--ring on --card", "--ring", "--card", 3.0]
    ]

    const failures: Array<string> = []
    for (const variant of variants) {
      for (const [label, fg, bg, minimum] of checks) {
        const ratio = contrastRatio(variant.vars[fg]!, variant.vars[bg]!)
        if (ratio < minimum) {
          failures.push(`${variant.name} ${label}: ${ratio.toFixed(2)}:1 < ${minimum}:1`)
        }
      }
    }

    expect(failures).toEqual([])
  })
})
