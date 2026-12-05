import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Slider } from "#ui/slider"

const SliderWithValueMessage = UiSchema.TaggedEnum({ MovedSlider: { value: Schema.Number } })

export const SliderWithValue = Html.component({
  name: "SliderWithValue",
  model: Schema.Struct({ temperature: Schema.Number }),
  message: SliderWithValueMessage
}).make({
  init: () => ({ temperature: 0.7 }),
  update: {
    MovedSlider: ($, { value }) => $.evolve({ temperature: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Slider(h, {
        props: { value: model.temperature, min: 0, max: 2, step: 0.1, largeStep: 0.5 },
        onEmit: {
          Moved: ({ value }) =>
            typeof value === "number" ? SliderWithValueMessage.MovedSlider({ value }) : undefined,
          Committed: () => undefined
        },
        view: (slider) =>
          slider.root(h.div).children(
            slider.header(h.div).children(
              slider.label(h.label).attr("for", "slider-temperature").children("Temperature"),
              slider.value(h.output).children(model.temperature.toFixed(1))
            ),
            slider.control(h.div).children(
              slider.track(h.div).children(
                slider.indicator(h.div),
                slider.thumb({
                  element: h.div,
                  input: h.input.attrs({ id: "slider-temperature", name: "temperature" })
                })
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.temperature < 0.5
          ? "Focused and repeatable."
          : model.temperature < 1.3
          ? "Balanced."
          : "Varied and surprising."
      )
    )
})
