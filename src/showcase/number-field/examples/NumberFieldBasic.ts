import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NumberField } from "#ui/number-field"

const NumberFieldBasicMessage = UiSchema.TaggedEnum({
  UpdatedNumberField: { value: Schema.NullOr(Schema.Number) }
})

export const NumberFieldBasic = Html.component({
  name: "NumberFieldBasic",
  model: Schema.Struct({ quantity: Schema.NullOr(Schema.Number) }),
  message: NumberFieldBasicMessage
}).make({
  init: () => ({ quantity: 3 }),
  update: {
    UpdatedNumberField: ($, { value }) => $.evolve({ quantity: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      NumberField(h, {
        props: { value: model.quantity, name: "quantity" },
        onEmit: {
          Updated: ({ value }) => NumberFieldBasicMessage.UpdatedNumberField({ value }),
          Committed: () => undefined
        },
        view: (numberField) =>
          numberField.root(h.div).children(
            numberField.group(h.div).children(
              numberField.decrement({ element: h.button }),
              numberField.input(h.input).attr("aria-label", "Quantity"),
              numberField.increment({ element: h.button })
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.quantity === null ? "The field is empty" : `In the Model: ${model.quantity}`
      )
    )
})
