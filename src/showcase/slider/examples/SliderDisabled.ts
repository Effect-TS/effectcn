import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Slider } from "#ui/slider"

const SliderDisabledMessage = UiSchema.TaggedEnum({
  MovedSlider: { value: Schema.Number },
  PressedAutomatic: {}
})

export const SliderDisabled = Html.component({
  name: "SliderDisabled",
  model: Schema.Struct({ brightness: Schema.Number, automatic: Schema.Boolean }),
  message: SliderDisabledMessage
}).make({
  init: () => ({ brightness: 65, automatic: true }),
  update: {
    MovedSlider: ($, { value }) => $.evolve({ brightness: value }),
    PressedAutomatic: ($) => $.evolve({ automatic: (automatic) => !automatic })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Slider(h, {
        props: { value: model.brightness, disabled: model.automatic },
        onEmit: {
          Moved: ({ value }) =>
            typeof value === "number" ? SliderDisabledMessage.MovedSlider({ value }) : undefined,
          Committed: () => undefined
        },
        view: (slider) =>
          slider.root(h.div).children(
            slider.header(h.div).children(
              slider.label(h.label).attr("for", "slider-brightness").children("Brightness"),
              slider.value(h.output).children(`${model.brightness}%`)
            ),
            slider.control(h.div).children(
              slider.track(h.div).children(
                slider.indicator(h.div),
                slider.thumb({
                  element: h.div,
                  input: h.input.attrs({ id: "slider-brightness", name: "brightness" })
                })
              )
            )
          )
      }),
      h.div.children(
        Button(h, { variant: "outline", size: "sm", onPress: SliderDisabledMessage.PressedAutomatic() })
          .children(model.automatic ? "Adjust manually" : "Set automatically")
      )
    )
})
