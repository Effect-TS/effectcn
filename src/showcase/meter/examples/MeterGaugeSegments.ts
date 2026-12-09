import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Meter } from "effect/ui/kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { MeterLabel, MeterRoot, MeterValue } from "#ui/meter"

const MeterGaugeSegmentsMessage = UiSchema.TaggedEnum({ PressedSendRequests: {}, PressedReset: {} })

const limit = 1000
const segments = Array.from({ length: 12 }, (_, index) => index)

const levelOf = (percentage: number) =>
  percentage >= 90 ? "high" as const : percentage >= 70 ? "medium" as const : "low" as const

export const MeterGaugeSegments = Html.component({
  name: "MeterGaugeSegments",
  model: Schema.Struct({ calls: Schema.Number }),
  message: MeterGaugeSegmentsMessage
}).make({
  init: () => ({ calls: 540 }),
  update: {
    PressedSendRequests: ($) => $.evolve({ calls: (calls) => Math.min(limit, calls + 90) }),
    PressedReset: ($) => $.evolve({ calls: 0 })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-4").children(
      Meter(h, {
        props: { value: model.calls, max: limit, valueText: `${model.calls} of ${limit} calls` },
        view: (meter) =>
          MeterRoot(h, meter, { level: levelOf(meter.percentage) }).children(
            MeterLabel(h, meter).children("API calls today"),
            MeterValue(h, meter),
            h.div.class("col-span-2 grid grid-cols-12 gap-1").attr("aria-hidden", "true").children(
              segments.map((index) =>
                h.span
                  .class(
                    "h-2 rounded-xs bg-secondary transition-colors duration-150 " +
                      "group-data-[level=low]/meter:data-[filled]:bg-success " +
                      "group-data-[level=medium]/meter:data-[filled]:bg-warning " +
                      "group-data-[level=high]/meter:data-[filled]:bg-destructive"
                  )
                  .attr("data-filled", meter.percentage > (index * 100) / segments.length ? "" : undefined)
              )
            )
          )
      }),
      h.div.class("flex items-center gap-2").children(
        Button(h, { variant: "outline", size: "sm", onPress: MeterGaugeSegmentsMessage.PressedSendRequests() })
          .children("Send 90 requests"),
        Button(h, { variant: "ghost", size: "sm", onPress: MeterGaugeSegmentsMessage.PressedReset() })
          .children("Reset")
      )
    )
})
