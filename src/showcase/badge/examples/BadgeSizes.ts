import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Badge, BadgeDot } from "#ui/badge"

const sizes = ["sm", "default", "lg"] as const

export const BadgeSizes = Html.component({
  name: "BadgeSizes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-col items-center gap-3").children(
      ...sizes.map((size) =>
        h.div.class("flex items-center gap-2").children(
          Badge(h, { size }).children("Beta"),
          Badge(h, { size, variant: "outline" }).children("v4.2.0"),
          Badge(h, { size, variant: "success" }).children(BadgeDot(h), "Live")
        )
      )
    )
})
