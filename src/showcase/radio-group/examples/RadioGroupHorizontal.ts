import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { RadioGroup } from "#ui/radio-group"

const RadioGroupHorizontalMessage = UiSchema.TaggedEnum({ PickedSize: { value: Schema.String } })

const sizes = ["S", "M", "L", "XL"]

export const RadioGroupHorizontal = Html.component({
  name: "RadioGroupHorizontal",
  model: Schema.Struct({ size: Schema.NullOr(Schema.String) }),
  message: RadioGroupHorizontalMessage
}).make({
  init: () => ({ size: "M" }),
  update: {
    PickedSize: ($, { value }) => $.evolve({ size: value })
  },
  view: (h, model) =>
    // Left and Right move and pick, as Up and Down do, whatever the layout.
    RadioGroup(h, {
      props: { value: model.size, items: sizes.map((value) => ({ value })), orientation: "horizontal" },
      onEmit: { Picked: ({ value }) => RadioGroupHorizontalMessage.PickedSize({ value }) },
      view: (radioGroup) =>
        h.div.class("flex flex-col items-start gap-3.5").children(
          radioGroup.legend(h.div).attr("id", "radio-group-size").children("Size"),
          radioGroup.root(h.div)
            .attr("aria-labelledby", "radio-group-size")
            .children(
              sizes.map((value) =>
                radioGroup.label(h.label).children(
                  radioGroup.radio({ element: h.button, value }).children(radioGroup.indicator({ element: h.span, value })),
                  value
                )
              )
            ),
          h.p.class("text-xs text-muted-foreground tabular-nums").children(`Size ${model.size ?? "not picked"}`)
        )
    })
})
