import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Field } from "#ui/field"
import { Slider } from "#ui/slider"

const FieldSliderMessage = UiSchema.TaggedEnum({ MovedSlider: { value: Schema.Number } })

export const FieldSlider = Html.component({
  name: "FieldSlider",
  model: Schema.Struct({ quality: Schema.Number }),
  message: FieldSliderMessage
}).make({
  init: () => ({ quality: 80 }),
  update: {
    MovedSlider: ($, { value }) => $.evolve({ quality: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Field(h, {
        props: { described: true },
        view: (field) =>
          field.root(h.div).children(
            Slider(h, {
              props: { value: model.quality, min: 10, step: 5, disabled: field.disabled },
              onEmit: {
                Moved: ({ value }) =>
                  typeof value === "number" ? FieldSliderMessage.MovedSlider({ value }) : undefined,
                Committed: () => undefined
              },
              view: (slider) =>
                slider.root(h.div).children(
                  slider.header(h.div).children(
                    field.label(h.label).children("Image quality"),
                    slider.value(h.output).children(`${model.quality}%`)
                  ),
                  slider.control(h.div).children(
                    slider.track(h.div).children(
                      slider.indicator(h.div),
                      // The field's control is the thumb's range input, so the label names it.
                      slider.thumb({ element: h.div, input: field.control(h.input).attr("name", "quality") })
                    )
                  )
                )
            }),
            field.description(h.p).children(
              model.quality < 50 ? "Small files with visible artefacts." : "Larger files that stay sharp."
            )
          )
      })
    )
})
