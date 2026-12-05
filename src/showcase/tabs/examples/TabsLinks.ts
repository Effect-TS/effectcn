import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Tabs } from "#ui/tabs"

const pages = [
  { value: "readme", label: "Readme", text: "Install the package, then draw your first component." },
  { value: "changelog", label: "Changelog", text: "0.1.0 is the first public preview." },
  { value: "license", label: "License", text: "MIT. Use it for anything." }
]

const TabsLinksMessage = UiSchema.TaggedEnum({ SelectedPage: { value: Schema.String } })

export const TabsLinks = Html.component({
  name: "TabsLinks",
  model: Schema.Struct({ page: Schema.String }),
  message: TabsLinksMessage
}).make({
  init: () => ({ page: "readme" }),
  update: {
    SelectedPage: ($, { value }) => $.evolve({ page: value })
  },
  view: (h, model) =>
    // A tab can be an <a>, so it has an address to copy or open in a new tab. A click follows the href unless
    // a handler prevents it, as here, where the panels are on this page and the Model holds the active one.
    Tabs(h, {
      props: { value: model.page, tabs: pages.map(({ value }) => ({ value })) },
      onEmit: { Selected: ({ value }) => TabsLinksMessage.SelectedPage({ value }) },
      view: (tabs) =>
        tabs.root(h.div.class("max-w-lg")).children(
          tabs.list(h.div).attr("aria-label", "Package").children(
            pages.map(({ label, value }) =>
              tabs.tab({
                element: h.a.attr("href", `#${value}`).on("click", () => undefined, { preventDefault: "always" }),
                value
              }).children(label)
            ),
            tabs.indicator(h.span)
          ),
          pages.map(({ text, value }) =>
            tabs.panel({ element: h.div, value })?.children(
              h.p.class("m-0 text-[13px] text-muted-foreground").children(text)
            )
          )
        )
    })
})
