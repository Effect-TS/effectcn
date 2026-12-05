import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Meter } from "#ui/meter"

const sizes = [
  { size: "sm", value: 35 },
  { size: "md", value: 60 },
  { size: "lg", value: 85 }
] as const

export const MeterSizes = Html.component({
  name: "MeterSizes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-sm flex-col gap-6").children(
      sizes.map(({ size, value }) =>
        Meter(h, {
          key: size,
          props: { value, size },
          view: (meter) =>
            meter.root(h.div).children(
              meter.label(h.span).children(size),
              meter.value(h.span),
              meter.track(h.div).children(
                meter.indicator(h.div)
              )
            )
        })
      )
    )
})
