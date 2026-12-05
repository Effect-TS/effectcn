import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Checkbox } from "#ui/checkbox"

const CheckboxWithDescriptionMessage = UiSchema.TaggedEnum({
  ToggledUpdates: { checked: Schema.Boolean }
})

export const CheckboxWithDescription = Html.component({
  name: "CheckboxWithDescription",
  model: Schema.Struct({ updates: Schema.Boolean }),
  message: CheckboxWithDescriptionMessage
}).make({
  init: () => ({ updates: true }),
  update: {
    ToggledUpdates: ($, { checked }) => $.evolve({ updates: checked })
  },
  view: (h, model) =>
    Checkbox(h, {
      props: { checked: model.updates, id: "checkbox-updates" },
      onEmit: { Toggled: ({ checked }) => CheckboxWithDescriptionMessage.ToggledUpdates({ checked }) },
      view: (checkbox) =>
        h.div.class("flex max-w-xs items-start gap-2.5").children(
          checkbox.root(h.button)
            .attr("aria-describedby", "checkbox-updates-description")
            .children(checkbox.indicator(h.span)),
          h.div.class("grid gap-1").children(
            checkbox.label(h.label).attr("for", "checkbox-updates").children("Product updates"),
            h.p.class("text-[13px] text-muted-foreground").attr("id", "checkbox-updates-description").children(
              "A short email when we ship something new. No more than one a month."
            )
          )
        )
    })
})
