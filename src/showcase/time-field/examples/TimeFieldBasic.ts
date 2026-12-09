import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { TimeField, TimeOfDay } from "effect/ui/kit"
import { Schema } from "effect"
import { TimeFieldInput } from "#ui/time-field"

const TimeFieldBasicMessage = UiSchema.TaggedEnum({
  CommittedTimeField: { time: Schema.NullOr(TimeOfDay) }
})

export const TimeFieldBasic = Html.component({
  name: "TimeFieldBasic",
  model: Schema.Struct({ time: Schema.NullOr(TimeOfDay) }),
  message: TimeFieldBasicMessage
}).make({
  init: () => ({ time: TimeOfDay.make("14:30") }),
  update: {
    CommittedTimeField: ($, { time }) => $.evolve({ time })
  },
  view: (h, model) =>
    TimeField(h, {
      props: { value: model.time, locale: "en-US" },
      onEmit: {
        Committed: ({ time }) => TimeFieldBasicMessage.CommittedTimeField({ time })
      },
      view: (timeField) =>
        h.div.class("flex flex-col items-center gap-3").children(
          TimeFieldInput(h, timeField).attr("aria-label", "Time"),
          h.p.class("m-0 font-mono text-xs text-muted-foreground tabular-nums").children(
            model.time === null ? "No time" : `value: "${model.time}"`
          )
        )
    })
})
