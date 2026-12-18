import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Slider } from "effect/ui/kit"
import { Schema } from "effect"
import { SliderControl, SliderIndicator, SliderRoot, SliderThumb, SliderTrack } from "#ui/slider"

const SliderRangeBubblesMessage = UiSchema.TaggedEnum({
  MovedSlider: { values: Schema.Array(Schema.Number) }
})

const hour = (value: number | undefined) => `${String(value ?? 0).padStart(2, "0")}:00`

const bubble =
  "pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-sm border bg-popover px-1.5 py-0.5 " +
  "text-[11px] font-medium text-foreground tabular-nums shadow-sm transition-colors duration-150 " +
  "group-data-[dragging]/thumb:border-brand group-has-[:focus-visible]/thumb:border-brand"

export const SliderRangeBubbles = Html.component({
  name: "SliderRangeBubbles",
  model: Schema.Struct({ hours: Schema.Array(Schema.Number) }),
  message: SliderRangeBubblesMessage
}).make({
  init: () => ({ hours: [9, 17] }),
  update: {
    MovedSlider: ($, { values }) => $.evolve({ hours: values })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5 pt-7").children(
      Slider(h, {
        props: { value: model.hours, min: 0, max: 24, step: 1, largeStep: 4, minStepsBetweenValues: 1 },
        onEmit: {
          Moved: ({ value }) =>
            typeof value === "number" ? undefined : SliderRangeBubblesMessage.MovedSlider({ values: value }),
          Committed: () => undefined
        },
        view: (slider) =>
          SliderRoot(h, slider).attr("aria-label", "Working hours").children(
            SliderControl(h, slider).children(
              SliderTrack(h, slider).children(
                SliderIndicator(h, slider),
                SliderThumb(h, slider, {
                  class: "group/thumb",
                  input: h.input.attrs({ name: "start", "aria-label": "Start", "aria-valuetext": hour(slider.values[0]) }),
                  index: 0
                }).children(h.span.attr("aria-hidden", "true").class(bubble).children(hour(slider.values[0]))),
                SliderThumb(h, slider, {
                  class: "group/thumb",
                  input: h.input.attrs({ name: "end", "aria-label": "End", "aria-valuetext": hour(slider.values[1]) }),
                  index: 1
                }).children(h.span.attr("aria-hidden", "true").class(bubble).children(hour(slider.values[1])))
              )
            ),
            h.div.class("flex justify-between px-2 text-[11px] text-muted-foreground tabular-nums").attr("aria-hidden", "true")
              .children(h.span.children("00:00"), h.span.children("24:00"))
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        `${(model.hours[1] ?? 0) - (model.hours[0] ?? 0)} hours a day`
      )
    )
})
