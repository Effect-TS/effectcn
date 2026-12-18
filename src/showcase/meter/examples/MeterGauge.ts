import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Meter } from "effect/ui/kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { MeterLabel, MeterRoot, MeterValue } from "#ui/meter"

const MeterGaugeMessage = UiSchema.TaggedEnum({ PressedLower: {}, PressedRaise: {} })

const levelOf = (load: number) => load >= 85 ? "high" as const : load >= 60 ? "medium" as const : "low" as const

const arc = "M4 20A14 14 0 0 1 32 20"

export const MeterGauge = Html.component({
  name: "MeterGauge",
  model: Schema.Struct({ load: Schema.Number }),
  message: MeterGaugeMessage
}).make({
  init: () => ({ load: 64 }),
  update: {
    PressedLower: ($) => $.evolve({ load: (load) => Math.max(0, load - 10) }),
    PressedRaise: ($) => $.evolve({ load: (load) => Math.min(100, load + 10) })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-5").children(
      Meter(h, {
        props: { value: model.load },
        view: (meter) =>
          MeterRoot(h, meter, { level: levelOf(model.load), class: "relative block w-56" })
            .style({ "--meter-percentage": String(meter.percentage) })
            .children(
              h.svg.class("block w-full").attrs({ viewBox: "0 0 36 22", fill: "none", "aria-hidden": "true" }).children(
                h.path.class("stroke-secondary").attrs({ d: arc, "stroke-width": "3.5", "stroke-linecap": "round" }),
                h.path
                  .class(
                    "transition-[stroke-dasharray,stroke] duration-300 ease-out [stroke-dasharray:var(--meter-percentage)_100] " +
                      "group-data-[level=low]/meter:stroke-success group-data-[level=medium]/meter:stroke-warning " +
                      "group-data-[level=high]/meter:stroke-destructive"
                  )
                  .attrs({ d: arc, "stroke-width": "3.5", "stroke-linecap": "round", pathLength: "100" })
              ),
              h.div.class("absolute inset-x-0 bottom-1 flex flex-col items-center").children(
                MeterValue(h, meter, { class: "text-2xl font-semibold text-foreground" }),
                MeterLabel(h, meter, { class: "text-xs font-normal text-muted-foreground" }).children("CPU load")
              )
            )
      }),
      h.div.class("flex items-center gap-2").children(
        Button(h, { variant: "outline", size: "sm", onPress: MeterGaugeMessage.PressedLower() }).children("Lower"),
        Button(h, { variant: "outline", size: "sm", onPress: MeterGaugeMessage.PressedRaise() }).children("Raise")
      ),
      h.p.class("m-0 text-xs text-muted-foreground").children("Below 60 is low, from 60 medium, from 85 high.")
    )
})
