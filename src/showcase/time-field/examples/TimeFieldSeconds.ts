import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { TimeField, TimeOfDay, timeOfDayParts } from "effect/ui/kit"
import { Schema } from "effect"
import { TimeFieldInput } from "#ui/time-field"

const TimeFieldSecondsMessage = UiSchema.TaggedEnum({
  CommittedLapTime: { time: Schema.NullOr(TimeOfDay) }
})

const secondsOf = (time: TimeOfDay): number => {
  const { hour, minute, second } = timeOfDayParts(time)
  return hour * 3600 + minute * 60 + second
}

export const TimeFieldSeconds = Html.component({
  name: "TimeFieldSeconds",
  model: Schema.Struct({ time: Schema.NullOr(TimeOfDay) }),
  message: TimeFieldSecondsMessage
}).make({
  init: () => ({ time: TimeOfDay.make("00:42:17") }),
  update: {
    CommittedLapTime: ($, { time }) => $.evolve({ time })
  },
  view: (h, model) =>
    TimeField(h, {
      props: { value: model.time, locale: "en-GB", hourCycle: "h23", seconds: true, name: "lap" },
      onEmit: {
        Committed: ({ time }) => TimeFieldSecondsMessage.CommittedLapTime({ time })
      },
      view: (timeField) =>
        h.label.class("flex flex-col items-start gap-1.5").children(
          h.span.class("text-[13px] font-medium").children("Lap time"),
          TimeFieldInput(h, timeField, { class: "font-mono" }),
          h.span.class("text-xs text-muted-foreground tabular-nums").children(
            model.time === null ? "Type hh:mm:ss" : `${secondsOf(model.time)} seconds`
          )
        )
    })
})
