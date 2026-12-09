import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Textarea } from "#ui/textarea"

const sizes = [
  { size: "sm", label: "Small" },
  { size: "default", label: "Default" },
  { size: "lg", label: "Large" }
] as const

export const TextareaSizes = Html.component({
  name: "TextareaSizes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      ...sizes.map(({ label, size }) =>
        Textarea(h, { size }).attrs({ placeholder: `${label} textarea`, "aria-label": `${label} textarea` })
      )
    )
})
