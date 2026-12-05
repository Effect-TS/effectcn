import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { NumberField } from "#ui/number-field"

const NumberFieldScrubMessage = UiSchema.TaggedEnum({
  UpdatedNumberField: { value: Schema.NullOr(Schema.Number) }
})

export const NumberFieldScrub = Html.component({
  name: "NumberFieldScrub",
  model: Schema.Struct({ rotation: Schema.NullOr(Schema.Number) }),
  message: NumberFieldScrubMessage
}).make({
  init: () => ({ rotation: 45 }),
  update: {
    UpdatedNumberField: ($, { value }) => $.evolve({ rotation: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      NumberField(h, {
        props: {
          value: model.rotation,
          min: -180,
          max: 180,
          allowWheelScrub: true,
          format: { style: "unit", unit: "degree" },
          locale: "en-US",
          name: "rotation"
        },
        onEmit: {
          Updated: ({ value }) => NumberFieldScrubMessage.UpdatedNumberField({ value }),
          Committed: () => undefined
        },
        view: (numberField) =>
          numberField.root(h.div).children(
            numberField.scrubArea({ element: h.span }).children(
              numberField.label(h.label).attr("for", "number-field-rotation").children("Rotation"),
              // Drawn only while a drag holds the pointer lock, in place of the hidden pointer.
              numberField.scrubAreaCursor(h.span)
            ),
            numberField.group(h.div).children(
              numberField.decrement({ element: h.button }),
              numberField.input(h.input.attr("id", "number-field-rotation")),
              numberField.increment({ element: h.button })
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground").children(
        "Drag across the label, or turn the wheel over the focused input."
      )
    )
})
