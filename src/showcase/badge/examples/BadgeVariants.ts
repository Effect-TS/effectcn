import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Badge } from "#ui/badge"

const variants = ["default", "secondary", "outline", "brand", "destructive", "success", "warning"] as const

export const BadgeVariants = Html.component({
  name: "BadgeVariants",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-wrap items-center justify-center gap-2").children(
      ...variants.map((variant) => Badge(h, { variant }).children(variant.charAt(0).toUpperCase() + variant.slice(1)))
    )
})
