import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { TimeField, TimeOfDay, timeOfDayParts } from "effect/ui/kit"
import { Schema } from "effect"
import { TimeFieldInput } from "#ui/time-field"

const TimeFieldRangeMessage = UiSchema.TaggedEnum({
  CommittedStart: { start: Schema.NullOr(TimeOfDay) },
  CommittedEnd: { end: Schema.NullOr(TimeOfDay) }
})

const minutesOf = (time: TimeOfDay): number => {
  const { hour, minute } = timeOfDayParts(time)
  return hour * 60 + minute
}

const summaryOf = (start: TimeOfDay | null, end: TimeOfDay | null): string => {
  if (start === null || end === null) return "Pick a start and an end."
  const minutes = minutesOf(end) - minutesOf(start)
  if (minutes <= 0) return "The meeting ends before it starts."
  const hours = Math.floor(minutes / 60)
  return hours === 0 ? `${minutes} min` : `${hours} h ${minutes % 60} min`
}

export const TimeFieldRange = Html.component({
  name: "TimeFieldRange",
  model: Schema.Struct({ start: Schema.NullOr(TimeOfDay), end: Schema.NullOr(TimeOfDay) }),
  message: TimeFieldRangeMessage
}).make({
  init: () => ({ start: TimeOfDay.make("10:00"), end: TimeOfDay.make("11:30") }),
  update: {
    CommittedStart: ($, { start }) => $.evolve({ start }),
    CommittedEnd: ($, { end }) => $.evolve({ end })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3").children(
      h.div.class("flex items-end gap-2").children(
        TimeField(h, {
          key: "start",
          props: { value: model.start, locale: "en-US", name: "start" },
          onEmit: {
            Committed: ({ time }) => TimeFieldRangeMessage.CommittedStart({ start: time })
          },
          view: (timeField) =>
            h.label.class("flex flex-col items-start gap-1.5").children(
              h.span.class("text-[13px] font-medium").children("From"),
              TimeFieldInput(h, timeField)
            )
        }),
        h.span.class("pb-2 text-[13px] text-muted-foreground").children("–"),
        TimeField(h, {
          key: "end",
          props: { value: model.end, locale: "en-US", name: "end" },
          onEmit: {
            Committed: ({ time }) => TimeFieldRangeMessage.CommittedEnd({ end: time })
          },
          view: (timeField) =>
            h.label.class("flex flex-col items-start gap-1.5").children(
              h.span.class("text-[13px] font-medium").children("To"),
              TimeFieldInput(h, timeField)
            )
        })
      ),
      h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(summaryOf(model.start, model.end))
    )
})
