import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Slider } from "effect/ui/kit"
import { Schema } from "effect"
import { SliderControl, SliderHeader, SliderIndicator, SliderLabel, SliderRoot, SliderThumb, SliderTrack } from "#ui/slider"

const SliderValueBubbleMessage = UiSchema.TaggedEnum({ MovedSlider: { value: Schema.Number } })

export const SliderValueBubble = Html.component({
  name: "SliderValueBubble",
  model: Schema.Struct({ opacity: Schema.Number }),
  message: SliderValueBubbleMessage
}).make({
  init: () => ({ opacity: 72 }),
  update: {
    MovedSlider: ($, { value }) => $.evolve({ opacity: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5 pt-6").children(
      Slider(h, {
        props: { value: model.opacity, min: 0, max: 100, step: 1, largeStep: 10 },
        onEmit: {
          Moved: ({ value }) =>
            typeof value === "number" ? SliderValueBubbleMessage.MovedSlider({ value }) : undefined,
          Committed: () => undefined
        },
        view: (slider) =>
          SliderRoot(h, slider).children(
            SliderHeader(h, slider).children(
              SliderLabel(h).attr("for", "slider-opacity").children("Layer opacity")
            ),
            SliderControl(h, slider).children(
              SliderTrack(h, slider).children(
                SliderIndicator(h, slider),
                SliderThumb(h, slider, {
                  class: "group/thumb",
                  input: h.input.attrs({ id: "slider-opacity", name: "opacity", "aria-valuetext": `${model.opacity}%` })
                }).children(
                  h.span
                    .attr("aria-hidden", "true")
                    .class(
                      "pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 scale-90 rounded-sm bg-primary " +
                        "px-1.5 py-0.5 text-[11px] font-medium text-primary-foreground tabular-nums opacity-0 " +
                        "transition-[opacity,scale] duration-150 group-hover/thumb:scale-100 group-hover/thumb:opacity-100 " +
                        "group-data-[dragging]/thumb:scale-100 group-data-[dragging]/thumb:opacity-100 " +
                        "group-has-[:focus-visible]/thumb:scale-100 group-has-[:focus-visible]/thumb:opacity-100"
                    )
                    .children(`${model.opacity}%`)
                )
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground").children("The bubble shows while you hover, drag or focus the thumb.")
    )
})
