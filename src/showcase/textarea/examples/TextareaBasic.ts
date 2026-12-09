import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Textarea } from "#ui/textarea"

const TextareaBasicMessage = UiSchema.TaggedEnum({ UpdatedMessage: { value: Schema.String } })

export const TextareaBasic = Html.component({
  name: "TextareaBasic",
  model: Schema.Struct({ message: Schema.String }),
  message: TextareaBasicMessage
}).make({
  init: () => ({ message: "" }),
  update: {
    UpdatedMessage: ($, { value }) => $.evolve({ message: () => value })
  },
  view: (h, model) =>
    h.div.class("w-full max-w-sm").children(
      Textarea(h)
        .attrs({ name: "message", placeholder: "Type your message here.", "aria-label": "Message" })
        .value(model.message)
        .on("input", ({ value }) => TextareaBasicMessage.UpdatedMessage({ value }))
    )
})
