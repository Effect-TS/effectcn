import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Spinner } from "#ui/spinner"

const sizes = ["xs", "sm", "default", "lg", "xl"] as const

export const SpinnerSizes = Html.component({
  name: "SpinnerSizes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex items-center gap-6").children(
      ...sizes.map((size) => Spinner(h, { size, variant: "brand", label: "Loading" }))
    )
})
