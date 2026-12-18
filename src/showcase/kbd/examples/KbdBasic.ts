import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Kbd, KbdGroup } from "#ui/kbd"

export const KbdBasic = Html.component({
  name: "KbdBasic",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-col items-center gap-3 text-sm text-muted-foreground").children(
      h.p.class("flex items-center gap-1.5").children("Search with ", KbdGroup(h, ["⌘", "K"])),
      h.p.class("flex items-center gap-1.5").children(
        "Press ",
        Kbd(h).children("Esc"),
        " to close, ",
        Kbd(h).children("↵"),
        " to confirm"
      )
    )
})
