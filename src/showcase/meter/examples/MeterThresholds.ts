import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Meter } from "#ui/meter"

const MeterThresholdsMessage = UiSchema.TaggedEnum({ UpdatedLoad: { value: Schema.String } })

const levelOf = (load: number) => load >= 85 ? "high" as const : load >= 60 ? "medium" as const : "low" as const

export const MeterThresholds = Html.component({
  name: "MeterThresholds",
  model: Schema.Struct({ load: Schema.Number }),
  message: MeterThresholdsMessage
}).make({
  init: () => ({ load: 72 }),
  update: {
    UpdatedLoad: ($, { value }) => $.evolve({ load: Number(value) })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-4").children(
      // The meter has no states of its own, so the level comes from the Model.
      Meter(h, {
        props: { value: model.load, level: levelOf(model.load) },
        view: (meter) =>
          meter.root(h.div).children(
            meter.label(h.span).children("CPU load"),
            meter.value(h.span),
            meter.track(h.div).children(
              meter.indicator(h.div)
            )
          )
      }),
      h.input.class("w-full accent-brand").attrs({ type: "range", min: "0", max: "100", "aria-label": "Simulated load" })
        .value(String(model.load))
        .on("input", ({ value }) => MeterThresholdsMessage.UpdatedLoad({ value })),
      h.p.class("m-0 text-xs text-muted-foreground").children("Below 60 is low, from 60 medium, from 85 high.")
    )
})
