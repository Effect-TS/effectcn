import { Html, HtmlServer } from "effect/ui/html"
import { Effect, Schema } from "effect"
import { describe, expect, it } from "vitest"
import { Example } from "../src/components/Example.ts"
import { plainCode } from "../src/lib/code.ts"
import { AutocompleteCommand } from "../src/showcase/autocomplete/examples/AutocompleteCommand.ts"
import { OTPFieldAlphanumeric } from "../src/showcase/otp-field/examples/OTPFieldAlphanumeric.ts"
import { OTPFieldWithSeparator } from "../src/showcase/otp-field/examples/OTPFieldWithSeparator.ts"
import { ProgressControlled } from "../src/showcase/progress/examples/ProgressControlled.ts"

const renderComponent = async (component: Parameters<typeof HtmlServer.renderToHtml>[0]) => {
  const { html } = await Effect.runPromise(HtmlServer.renderToHtml(component, {}))
  return html
}

describe("example and showcase accessibility", () => {
  it("renders Example Preview/Code with APG tablist, controls, panels, and roving tabindex", async () => {
    const Host = Html.component({
      name: "ExampleHost",
      model: Schema.Struct({}),
      message: Schema.Never
    }).make({
      init: () => ({}),
      update: ($) => $.model,
      view: (h) =>
        Example(h, {
          props: { code: plainCode("const answer = 42") },
          slots: { preview: h.span.children("Live preview") }
        })
    })
    const html = await renderComponent(Host)
    expect(html).toContain('role="tablist"')
    expect(html).toContain('aria-label="Example view"')
    expect(html).toMatch(/role="tab"[^>]*aria-selected="true"[^>]*tabindex="0"[^>]*aria-controls="[^"]+"/)
    expect(html).toMatch(/role="tab"[^>]*aria-selected="false"[^>]*tabindex="-1"[^>]*aria-controls="[^"]+"/)
    const panels = html.match(/role="tabpanel"[^>]*aria-labelledby="[^"]+"/g) ?? []
    expect(panels).toHaveLength(2)
    expect(html).toContain("Live preview")
    expect(html).toContain("const answer = 42")
  })

  it("renders ProgressControlled without a dangling aria-labelledby reference", async () => {
    const html = await renderComponent(ProgressControlled)
    const labelledBy = html.match(/role="progressbar"[^>]*aria-labelledby="([^"]+)"/)?.[1]
    expect(labelledBy).toBeTruthy()
    expect(html).toContain(`id="${labelledBy}"`)
    expect(html).toContain("Profile completed")
  })

  it("labels the inline listbox in AutocompleteCommand", async () => {
    const html = await renderComponent(AutocompleteCommand)
    expect(html).toMatch(/<div\b[^>]*role="listbox"[^>]*aria-label="Commands"|<div\b[^>]*aria-label="Commands"[^>]*role="listbox"/)
  })

  it("names all OTP slots in SSR HTML for OTPFieldWithSeparator and OTPFieldAlphanumeric", async () => {
    for (const [component, labelId, count] of [
      [OTPFieldWithSeparator, "otp-separator-label", 6],
      [OTPFieldAlphanumeric, "otp-invite-label", 5]
    ] as const) {
      const html = await renderComponent(component)
      expect(html).toContain(`id="${labelId}"`)
      const labelledSlots = html.match(new RegExp(`<input\\b[^>]*aria-labelledby="${labelId} [^"]+"`, "g")) ?? []
      expect(labelledSlots).toHaveLength(count)
    }
  })
})
