import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { RadioGroup } from "#ui/radio-group"

const RadioGroupBasicMessage = UiSchema.TaggedEnum({ PickedDensity: { value: Schema.String } })

const densities = [
  { value: "default", label: "Default" },
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" }
]

export const RadioGroupBasic = Html.component({
  name: "RadioGroupBasic",
  model: Schema.Struct({ density: Schema.NullOr(Schema.String) }),
  message: RadioGroupBasicMessage
}).make({
  init: () => ({ density: "comfortable" }),
  update: {
    PickedDensity: ($, { value }) => $.evolve({ density: value })
  },
  view: (h, model) =>
    RadioGroup(h, {
      props: { value: model.density, items: densities.map(({ value }) => ({ value })) },
      onEmit: { Picked: ({ value }) => RadioGroupBasicMessage.PickedDensity({ value }) },
      view: (radioGroup) =>
        radioGroup.root(h.div).attr("aria-label", "Density").children(
          densities.map(({ label, value }) =>
            radioGroup.label(h.label).children(
              radioGroup.radio({ element: h.button, value }).children(radioGroup.indicator({ element: h.span, value })),
              label
            )
          )
        )
    })
})
