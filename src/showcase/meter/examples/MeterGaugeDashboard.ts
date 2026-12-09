import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Meter } from "effect/ui/kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { MeterLabel, MeterRoot, MeterValue } from "#ui/meter"

const MeterGaugeDashboardMessage = UiSchema.TaggedEnum({ PressedRefresh: {} })

const samples = [
  { cpu: 34, memory: 71, disk: 92 },
  { cpu: 58, memory: 66, disk: 92 },
  { cpu: 87, memory: 79, disk: 93 },
  { cpu: 21, memory: 52, disk: 93 }
]

const levelOf = (value: number) => value >= 85 ? "high" as const : value >= 60 ? "medium" as const : "low" as const

const arc = "M4 20A14 14 0 0 1 32 20"

export const MeterGaugeDashboard = Html.component({
  name: "MeterGaugeDashboard",
  model: Schema.Struct({ sample: Schema.Number }),
  message: MeterGaugeDashboardMessage
}).make({
  init: () => ({ sample: 0 }),
  update: {
    PressedRefresh: ($) => $.evolve({ sample: (sample) => (sample + 1) % samples.length })
  },
  view: (h, model) => {
    const sample = samples[model.sample] ?? samples[0]!
    const gauges = [
      { id: "cpu", label: "CPU", value: sample.cpu },
      { id: "memory", label: "Memory", value: sample.memory },
      { id: "disk", label: "Disk", value: sample.disk }
    ]
    return h.div.class("flex w-full max-w-md flex-col gap-4 rounded-lg border bg-card p-5 shadow-sm").children(
      h.div.class("flex items-start justify-between gap-3").children(
        h.div.children(
          h.h4.class("m-0 text-sm font-medium").children("web-01"),
          h.p.class("m-0 text-[13px] text-muted-foreground").children("eu-north · 4 vCPU · 16 GB")
        ),
        Button(h, { variant: "outline", size: "sm", onPress: MeterGaugeDashboardMessage.PressedRefresh() })
          .children("Refresh")
      ),
      h.div.class("grid grid-cols-3 gap-4").children(
        gauges.map((gauge) =>
          Meter(h, {
            key: gauge.id,
            props: { value: gauge.value },
            view: (meter) =>
              MeterRoot(h, meter, { level: levelOf(gauge.value), class: "relative block" })
                .style({ "--meter-percentage": String(meter.percentage) })
                .children(
                  h.svg.class("block w-full").attrs({ viewBox: "0 0 36 22", fill: "none", "aria-hidden": "true" }).children(
                    h.path.class("stroke-secondary").attrs({ d: arc, "stroke-width": "3", "stroke-linecap": "round" }),
                    h.path
                      .class(
                        "transition-[stroke-dasharray,stroke] duration-300 ease-out [stroke-dasharray:var(--meter-percentage)_100] " +
                          "group-data-[level=low]/meter:stroke-success group-data-[level=medium]/meter:stroke-warning " +
                          "group-data-[level=high]/meter:stroke-destructive"
                      )
                      .attrs({ d: arc, "stroke-width": "3", "stroke-linecap": "round", pathLength: "100" })
                  ),
                  h.div.class("absolute inset-x-0 bottom-0 flex flex-col items-center").children(
                    MeterValue(h, meter, { class: "text-sm font-semibold text-foreground" }),
                    MeterLabel(h, meter, { class: "text-[11px] font-normal text-muted-foreground" }).children(gauge.label)
                  )
                )
          })
        )
      )
    )
  }
})
