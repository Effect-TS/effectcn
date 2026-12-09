import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { KbdGroup } from "#ui/kbd"

const shortcuts = [
  { label: "New document", keys: ["⌘", "N"] },
  { label: "Save", keys: ["⌘", "S"] },
  { label: "Find in file", keys: ["⌘", "F"] },
  { label: "Command palette", keys: ["⇧", "⌘", "P"] }
] as const

export const KbdShortcutList = Html.component({
  name: "KbdShortcutList",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.ul.class("w-full max-w-xs divide-y divide-border rounded-lg border text-[13px]").children(
      ...shortcuts.map(({ label, keys }) =>
        h.li.class("flex items-center justify-between px-3 py-2").children(
          h.span.children(label),
          KbdGroup(h, keys)
        )
      )
    )
})
