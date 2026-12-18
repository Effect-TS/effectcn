import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { KbdGroup } from "#ui/kbd"

const KbdInButtonMessage = UiSchema.TaggedEnum({ PressedSearch: {} })

export const KbdInButton = Html.component({
  name: "KbdInButton",
  model: Schema.Struct({ presses: Schema.Number }),
  message: KbdInButtonMessage
}).make({
  init: () => ({ presses: 0 }),
  update: {
    PressedSearch: ($) => $.evolve({ presses: (presses) => presses + 1 })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3").children(
      Button(h, { variant: "outline", class: "w-64 justify-between text-muted-foreground", onPress: KbdInButtonMessage.PressedSearch() })
        .children("Search the docs…", KbdGroup(h, ["⌘", "K"], { size: "sm" })),
      h.p.class("text-xs text-muted-foreground").children(
        model.presses === 0 ? "The hint tells people the faster way in." : `Opened search ${model.presses} time${model.presses === 1 ? "" : "s"}`
      )
    )
})
