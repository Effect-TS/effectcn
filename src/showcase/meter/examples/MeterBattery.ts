import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Meter } from "#ui/meter"

const MeterBatteryMessage = UiSchema.TaggedEnum({ PressedCharge: {}, PressedDrain: {} })

export const MeterBattery = Html.component({
  name: "MeterBattery",
  model: Schema.Struct({ battery: Schema.Number }),
  message: MeterBatteryMessage
}).make({
  init: () => ({ battery: 68 }),
  update: {
    PressedCharge: ($) => $.evolve({ battery: (battery) => Math.min(100, battery + 8) }),
    PressedDrain: ($) => $.evolve({ battery: (battery) => Math.max(0, battery - 8) })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-5").children(
      // The ring part skips the indicator and draws from meter.percentage.
      Meter(h, {
        props: { value: model.battery },
        view: (meter) =>
          meter.ring(h.div).children(
            meter.value(h.span.class("text-xl font-semibold text-foreground")),
            meter.label(h.span.class("text-xs font-normal text-muted-foreground"))
              .children("Battery")
          )
      }),
      h.div.class("flex items-center gap-2").children(
        Button(h, { variant: "outline", size: "sm", onPress: MeterBatteryMessage.PressedDrain() })
          .children("Drain"),
        Button(h, { variant: "outline", size: "sm", onPress: MeterBatteryMessage.PressedCharge() })
          .children("Charge")
      )
    )
})
