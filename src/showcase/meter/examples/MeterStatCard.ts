import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Meter } from "#ui/meter"

const stats = [
  { id: "requests", label: "Requests", used: 8200, quota: 10000, unit: "" },
  { id: "bandwidth", label: "Bandwidth", used: 38, quota: 100, unit: " GB" },
  { id: "seats", label: "Seats", used: 9, quota: 10, unit: "" }
]

// The level is a prop, so it comes from the share of the quota used.
const levelOf = (share: number) => share >= 0.9 ? "high" as const : share >= 0.75 ? "medium" as const : undefined

export const MeterStatCard = Html.component({
  name: "MeterStatCard",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-sm flex-col gap-5 rounded-lg border bg-card p-5 shadow-sm").children(
      h.div.children(
        h.h4.class("m-0 text-sm font-medium").children("Usage this month"),
        h.p.class("m-0 text-[13px] text-muted-foreground").children("The plan renews on the 1st.")
      ),
      stats.map((stat) =>
        Meter(h, {
          key: stat.id,
          props: {
            value: stat.used,
            max: stat.quota,
            valueText: `${stat.used.toLocaleString("en")} / ${stat.quota.toLocaleString("en")}${stat.unit}`,
            size: "sm",
            level: levelOf(stat.used / stat.quota)
          },
          view: (meter) =>
            meter.root(h.div).children(
              meter.label(h.span).children(stat.label),
              meter.value(h.span),
              meter.track(h.div).children(
                meter.indicator(h.div)
              )
            )
        })
      )
    )
})
