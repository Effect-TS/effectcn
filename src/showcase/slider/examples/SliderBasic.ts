import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Slider } from "#ui/slider"

const SliderBasicMessage = UiSchema.TaggedEnum({
  MovedSlider: { value: Schema.Number },
  CommittedSlider: { value: Schema.Number }
})

export const SliderBasic = Html.component({
  name: "SliderBasic",
  model: Schema.Struct({ volume: Schema.Number, committed: Schema.Number }),
  message: SliderBasicMessage
}).make({
  init: () => ({ volume: 40, committed: 40 }),
  update: {
    MovedSlider: ($, { value }) => $.evolve({ volume: value }),
    CommittedSlider: ($, { value }) => $.evolve({ committed: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-4").children(
      Slider(h, {
        props: { value: model.volume },
        // The events carry a number because the value prop is one.
        onEmit: {
          Moved: ({ value }) =>
            typeof value === "number" ? SliderBasicMessage.MovedSlider({ value }) : undefined,
          Committed: ({ value }) =>
            typeof value === "number" ? SliderBasicMessage.CommittedSlider({ value }) : undefined
        },
        view: (slider) =>
          slider.root(h.div).children(
            slider.control(h.div).children(
              slider.track(h.div).children(
                slider.indicator(h.div),
                slider.thumb({ element: h.div, input: h.input.attrs({ name: "volume", "aria-label": "Volume" }) })
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        `Moved to ${model.volume}, committed at ${model.committed}`
      )
    )
})
