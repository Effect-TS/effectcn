import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { KbdGroup } from "#ui/kbd"

export const KbdSizes = Html.component({
  name: "KbdSizes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex items-center gap-4").children(
      KbdGroup(h, ["⇧", "⌘", "P"], { size: "sm" }),
      KbdGroup(h, ["⇧", "⌘", "P"]),
      KbdGroup(h, ["⇧", "⌘", "P"], { size: "lg" })
    )
})
