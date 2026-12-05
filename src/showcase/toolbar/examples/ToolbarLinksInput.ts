import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Button } from "@effect/ui-kit"
import { Schema } from "effect"
import { Toolbar } from "#ui/toolbar"

const ToolbarLinksInputMessage = UiSchema.TaggedEnum({
  PressedNew: {},
  UpdatedSearch: { value: Schema.String }
})

export const ToolbarLinksInput = Html.component({
  name: "ToolbarLinksInput",
  model: Schema.Struct({ search: Schema.String, created: Schema.Number }),
  message: ToolbarLinksInputMessage
}).make({
  init: () => ({ search: "", created: 0 }),
  update: {
    PressedNew: ($) => $.evolve({ created: (created) => created + 1 }),
    UpdatedSearch: ($, { value }) => $.evolve({ search: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Toolbar(h, {
        props: { items: [{ value: "new" }, { value: "docs" }, { value: "source" }, { value: "search" }] },
        view: (toolbar) =>
          toolbar.root(h.div).attr("aria-label", "Issues").children(
            Button(h, {
              element: toolbar.textButton({ element: h.button, value: "new" }),
              onPress: ToolbarLinksInputMessage.PressedNew()
            }).children("New issue"),
            toolbar.separator(h.div),
            toolbar.link({ element: h.a.attr("href", "https://effect.website/docs"), value: "docs" })
              .attrs({ target: "_blank", rel: "noreferrer" })
              .children("Docs"),
            toolbar.link({ element: h.a.attr("href", "https://github.com/Effect-TS/ui"), value: "source" })
              .attrs({ target: "_blank", rel: "noreferrer" })
              .children("Source"),
            // Left and Right also move the caret, so a text input goes last.
            toolbar.input({
              element: h.input.attrs({ type: "search", placeholder: "Search issues…", "aria-label": "Search issues…" }),
              value: "search"
            })
              .value(model.search)
              .on("input", ({ value }) => ToolbarLinksInputMessage.UpdatedSearch({ value }))
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        `${model.created} created` + (model.search === "" ? "" : `, searching for "${model.search}"`)
      )
    )
})
