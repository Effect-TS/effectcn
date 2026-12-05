import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Checkbox } from "#ui/checkbox"
import { CheckboxGroup } from "#ui/checkbox-group"

const CheckboxGroupHorizontalMessage = UiSchema.TaggedEnum({
  UpdatedDays: { value: Schema.Array(Schema.String) }
})

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export const CheckboxGroupHorizontal = Html.component({
  name: "CheckboxGroupHorizontal",
  model: Schema.Struct({ days: Schema.Array(Schema.String) }),
  message: CheckboxGroupHorizontalMessage
}).make({
  init: () => ({ days: ["Mon", "Wed", "Fri"] }),
  update: {
    UpdatedDays: ($, { value }) => $.evolve({ days: value })
  },
  view: (h, model) =>
    CheckboxGroup(h, {
      props: { value: model.days, orientation: "horizontal" },
      onEmit: { Updated: ({ value }) => CheckboxGroupHorizontalMessage.UpdatedDays({ value }) },
      view: (checkboxGroup) =>
        h.div.class("flex flex-col items-start gap-3.5").children(
          checkboxGroup.legend(h.div).attr("id", "checkbox-group-days").children("Repeat on"),
          checkboxGroup.root(h.div.class("gap-1.5"))
            .attr("aria-labelledby", "checkbox-group-days")
            .children(
              // A chip needs no indicator: the text inside the button names it.
              days.map((day) =>
                Checkbox(h, {
                  key: day,
                  props: { value: day, variant: "chip" },
                  view: (checkbox) => checkbox.root(h.button).children(day)
                })
              )
            ),
          h.p.class("text-xs text-muted-foreground tabular-nums").children(
            model.days.length === 0
              ? "Never repeats"
              : `Repeats on ${days.filter((day) => model.days.includes(day)).join(", ")}`
          )
        )
    })
})
