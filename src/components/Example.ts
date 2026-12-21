import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Tabs } from "effect/ui/kit"
import { Schema } from "effect"
import { Code } from "../lib/code.ts"
import { CodeBlock } from "./CodeBlock.ts"

const ExampleTab = Schema.Literals(["preview", "code"])
const exampleTabs = [{ value: "preview" }, { value: "code" }] as const

export const ExampleMessage = UiSchema.TaggedEnum({
  SelectedTab: { tab: ExampleTab }
})

/**
 * The frame around a live example: a Preview tab with
 * the running component, and a Code tab with the source it runs.
 */
export const Example = Html.component({
  name: "Example",
  props: Schema.Struct({
    code: Code,
    layout: Schema.optional(Schema.Literals(["center", "stretch"]))
  }),
  model: Schema.Struct({ tab: ExampleTab }),
  message: ExampleMessage,
  slots: ["preview"]
}).make({
  init: () => ({ tab: "preview" as const }),
  update: {
    SelectedTab: ($, { tab }) => $.evolve({ tab })
  },
  view: (h, model) =>
    Tabs(h, {
      props: { value: model.tab, tabs: exampleTabs, keepMounted: true },
      onEmit: {
        Selected: ({ value }) =>
          value === "preview" || value === "code"
            ? ExampleMessage.SelectedTab({ tab: value })
            : undefined
      },
      view: (tabs) =>
        tabs.root(h.div.class("example")).children(
          tabs.list(h.div.class("example-tabs").attr("aria-label", "Example view")).children(
            tabs.tab({ element: h.button.class("example-tab"), value: "preview" }).children("Preview"),
            tabs.tab({ element: h.button.class("example-tab"), value: "code" }).children("Code")
          ),
          // Both panels stay mounted so the preview keeps its state under the
          // Code tab and crawlers still receive the source in SSR HTML.
          tabs.panel({
            element: h.div.class("example-preview").attr("data-layout", h.props.layout ?? "center"),
            value: "preview"
          })?.children(h.slots.preview),
          tabs.panel({
            element: h.div.class("example-code"),
            value: "code"
          })?.children(CodeBlock(h, { props: { code: h.props.code } }))
        )
    })
})
