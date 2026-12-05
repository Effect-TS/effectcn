import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NumberField } from "#ui/number-field"

const NumberFieldRangeMessage = UiSchema.TaggedEnum({
  UpdatedNumberField: { value: Schema.NullOr(Schema.Number) }
})

export const NumberFieldRange = Html.component({
  name: "NumberFieldRange",
  model: Schema.Struct({ guests: Schema.NullOr(Schema.Number) }),
  message: NumberFieldRangeMessage
}).make({
  init: () => ({ guests: 2 }),
  update: {
    UpdatedNumberField: ($, { value }) => $.evolve({ guests: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      NumberField(h, {
        props: { value: model.guests, min: 1, max: 8, step: 1, largeStep: 4, name: "guests" },
        onEmit: {
          Updated: ({ value }) => NumberFieldRangeMessage.UpdatedNumberField({ value }),
          Committed: () => undefined
        },
        view: (numberField) =>
          numberField.root(h.div).children(
            numberField.label(h.label).attr("for", "number-field-guests").children("Guests"),
            numberField.group(h.div).children(
              numberField.decrement({ element: h.button }),
              numberField.input(h.input.attr("id", "number-field-guests")),
              numberField.increment({ element: h.button })
            )
          )
      }),
      h.p.class("max-w-70 text-center text-xs text-muted-foreground").children(
        "1 to 8. Home and End jump to the bounds, and Shift with an arrow moves by 4."
      )
    )
})
