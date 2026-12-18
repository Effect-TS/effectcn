import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Textarea } from "#ui/textarea"

export const TextareaStates = Html.component({
  name: "TextareaStates",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      Textarea(h).attrs({ disabled: "", placeholder: "Comments are turned off", "aria-label": "Disabled" }),
      Textarea(h).attrs({ readonly: "", "aria-label": "Read-only" }).value("Signed on 3 December. This note can't be changed."),
      Textarea(h).attrs({ "aria-invalid": "true", "aria-label": "Invalid" }).value("Too short")
    )
})
