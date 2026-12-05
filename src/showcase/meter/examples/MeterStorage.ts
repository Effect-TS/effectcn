import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Meter } from "#ui/meter"

export const MeterStorage = Html.component({
  name: "MeterStorage",
  model: Schema.Struct({ used: Schema.Number, quota: Schema.Number }),
  message: Schema.Never
}).make({
  init: () => ({ used: 12, quota: 16 }),
  update: ($) => $.model,
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-4").children(
      Meter(h, {
        props: { value: model.used, max: model.quota, valueText: `${model.used} of ${model.quota} GB` },
        view: (meter) =>
          meter.root(h.div).children(
            meter.label(h.span).children("Storage"),
            meter.value(h.span),
            meter.track(h.div).children(
              meter.indicator(h.div)
            )
          )
      })
    )
})
