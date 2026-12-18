import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { TimeField, TimeOfDay } from "effect/ui/kit"
import { Schema } from "effect"
import { TimeFieldInput } from "#ui/time-field"

const TimeFieldHourCycleMessage = UiSchema.TaggedEnum({
  CommittedTimeField: { time: Schema.NullOr(TimeOfDay) }
})

const clocks = [
  { hourCycle: "h12", label: "12-hour" },
  { hourCycle: "h23", label: "24-hour" }
] as const

export const TimeFieldHourCycle = Html.component({
  name: "TimeFieldHourCycle",
  model: Schema.Struct({ time: Schema.NullOr(TimeOfDay) }),
  message: TimeFieldHourCycleMessage
}).make({
  init: () => ({ time: TimeOfDay.make("18:45") }),
  update: {
    CommittedTimeField: ($, { time }) => $.evolve({ time })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap justify-center gap-4").children(
      ...clocks.map(({ hourCycle, label }) =>
        TimeField(h, {
          key: hourCycle,
          props: { value: model.time, locale: "en-US", hourCycle },
          onEmit: {
            Committed: ({ time }) => TimeFieldHourCycleMessage.CommittedTimeField({ time })
          },
          view: (timeField) =>
            h.label.class("flex flex-col items-start gap-1.5").children(
              h.span.class("text-[13px] font-medium").children(label),
              TimeFieldInput(h, timeField),
              h.span.class("font-mono text-xs text-muted-foreground").children(timeField.pattern)
            )
        })
      )
    )
})
