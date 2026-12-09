import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { ButtonGroup } from "#ui/button-group"

const ButtonGroupBasicMessage = UiSchema.TaggedEnum({ PressedMailAction: { action: Schema.String } })

const actions = ["Archive", "Report", "Snooze"]

export const ButtonGroupBasic = Html.component({
  name: "ButtonGroupBasic",
  model: Schema.Struct({ last: Schema.NullOr(Schema.String) }),
  message: ButtonGroupBasicMessage
}).make({
  init: () => ({ last: null }),
  update: {
    PressedMailAction: ($, { action }) => $.evolve({ last: action })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      ButtonGroup(h, { label: "Message actions" }).children(
        actions.map((action) =>
          Button(h, { variant: "outline", onPress: ButtonGroupBasicMessage.PressedMailAction({ action }) })
            .key(action)
            .children(action)
        )
      ),
      h.p.class("text-xs text-muted-foreground").children(model.last === null ? "Press an action" : `Pressed ${model.last}`)
    )
})
