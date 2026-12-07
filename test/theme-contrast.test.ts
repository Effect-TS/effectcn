import { readFileSync } from "node:fs"
import postcss from "postcss"
import { describe, expect, it } from "vitest"

type Mode = "light" | "dark"
type Tokens = Map<string, string>

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8")

const themes = new Map<string, Record<Mode, Tokens>>()
for (const file of ["src/styles/tokens.css", "src/styles/themes.css"]) {
  postcss.parse(read(file)).walkRules((rule) => {
    for (const selector of rule.selectors) {
      const theme = selector.match(/\[data-theme="([a-z]+)"\]/)?.[1]
      if (theme === undefined) continue
      const modes = themes.get(theme) ?? { light: new Map(), dark: new Map() }
      themes.set(theme, modes)
      const tokens = modes[selector.includes(".dark") ? "dark" : "light"]
      rule.walkDecls(/^--/, (decl) => void tokens.set(decl.prop, decl.value))
    }
  })
}

const rgb = (color: string): [number, number, number] => {
  const hex = color.match(/^#([0-9a-f]{6})$/i)?.[1]
  if (hex !== undefined) return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number]
  const hsl = color.match(/^hsl\(([\d.]+) ([\d.]+)% ([\d.]+)%\)$/)
  if (hsl === null) throw new Error(`unsupported colour ${color}`)
  const [h, s, l] = [Number(hsl[1]), Number(hsl[2]) / 100, Number(hsl[3]) / 100]
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    return 255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))
  }
  return [f(0), f(8), f(4)]
}

const luminance = (color: string) => {
  const [r, g, b] = rgb(color).map((channel) => {
    const c = channel / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a: string, b: string) => {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (lighter + 0.05) / (darker + 0.05)
}

const pairs = [
  ["--destructive", "--background"],
  ["--destructive", "--popover"],
  ["--destructive-foreground", "--destructive"]
] as const

describe("theme contrast", () => {
  it("finds the 16 themes", () => {
    expect(themes.size).toBe(16)
  })

  for (const [theme, modes] of themes) {
    for (const mode of ["light", "dark"] as const) {
      for (const [text, surface] of pairs) {
        it(`${theme} ${mode}: ${text} on ${surface} reaches 4.5:1`, () => {
          const token = (name: string) => modes[mode].get(name) ?? modes.light.get(name)!
          expect(contrast(token(text), token(surface))).toBeGreaterThanOrEqual(4.5)
        })
      }
    }
  }
})
