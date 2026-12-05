import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Field } from "#ui/field"
import { NumberField } from "#ui/number-field"

const NumberFieldStackedMessage = UiSchema.TaggedEnum({
  UpdatedNumberField: { value: Schema.NullOr(Schema.Number) }
})

export const NumberFieldStacked = Html.component({
  name: "NumberFieldStacked",
  model: Schema.Struct({ seats: Schema.NullOr(Schema.Number) }),
  message: NumberFieldStackedMessage
}).make({
  init: () => ({ seats: 5 }),
  update: {
    UpdatedNumberField: ($, { value }) => $.evolve({ seats: value })
  },
  view: (h, model) =>
    Field(h, {
      props: { described: true, invalid: model.seats === null },
      view: (field) =>
        NumberField(h, {
          props: {
            value: model.seats,
            min: 1,
            max: 50,
            required: true,
            name: "seats",
            disabled: field.disabled,
            variant: "stacked"
          },
          onEmit: {
            Updated: ({ value }) => NumberFieldStackedMessage.UpdatedNumberField({ value }),
            Committed: () => undefined
          },
          view: (numberField) =>
            numberField.root(field.root(h.div.class("w-fit"))).children(
              field.label(h.label).children("Seats"),
              numberField.group(h.div).children(
                numberField.input(field.control(h.input)),
                numberField.steppers(h.div).children(
                  numberField.increment({ element: h.button }),
                  numberField.decrement({ element: h.button })
                )
              ),
              field.description(h.p).children(
                model.seats === null ? "" : `$${model.seats * 12} per month`
              ),
              field.error(h.div)?.children("Enter how many seats you need")
            )
        })
    })
})
