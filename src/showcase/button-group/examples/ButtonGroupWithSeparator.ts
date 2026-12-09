import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "#ui/button-group"

const ButtonGroupWithSeparatorMessage = UiSchema.TaggedEnum({ PressedClipboardAction: { action: Schema.String } })

export const ButtonGroupWithSeparator = Html.component({
  name: "ButtonGroupWithSeparator",
  model: Schema.Struct({ last: Schema.NullOr(Schema.String) }),
  message: ButtonGroupWithSeparatorMessage
}).make({
  init: () => ({ last: null }),
  update: {
    PressedClipboardAction: ($, { action }) => $.evolve({ last: action })
  },
  view: (h, model) => {
    const button = (variant: "default" | "secondary", action: string) =>
      Button(h, { variant, size: "sm", onPress: ButtonGroupWithSeparatorMessage.PressedClipboardAction({ action }) })
        .key(action)
        .children(action)

    return h.div.class("flex flex-col items-center gap-4").children(
      ButtonGroup(h, { label: "Clipboard" }).children(
        button("secondary", "Cut"),
        ButtonGroupSeparator(h).key("first"),
        button("secondary", "Copy"),
        ButtonGroupSeparator(h).key("second"),
        button("secondary", "Paste")
      ),
      ButtonGroup(h, { label: "Publish" }).children(
        button("default", "Save draft"),
        ButtonGroupSeparator(h, { class: "bg-primary-foreground/25" }).key("separator"),
        button("default", "Publish")
      ),
      h.p.class("text-xs text-muted-foreground").children(model.last === null ? "Press a button" : `Pressed ${model.last}`)
    )
  }
})
