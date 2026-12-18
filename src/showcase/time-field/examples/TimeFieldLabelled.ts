import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Field, formatTimeOfDay, TimeField, TimeOfDay } from "effect/ui/kit"
import { Schema } from "effect"
import { TimeFieldInput } from "#ui/time-field"

const TimeFieldLabelledMessage = UiSchema.TaggedEnum({
  CommittedPickupTime: { time: Schema.NullOr(TimeOfDay) }
})

const opens = TimeOfDay.make("09:00")
const closes = TimeOfDay.make("17:30")
const label = (time: TimeOfDay) => formatTimeOfDay(time, { locale: "en-US" })

const errorOf = (time: TimeOfDay | null): string | null =>
  time === null
    ? "Enter a pickup time."
    : time < opens || time > closes
    ? `We're open from ${label(opens)} to ${label(closes)}.`
    : null

export const TimeFieldLabelled = Html.component({
  name: "TimeFieldLabelled",
  model: Schema.Struct({ time: Schema.NullOr(TimeOfDay) }),
  message: TimeFieldLabelledMessage
}).make({
  init: () => ({ time: TimeOfDay.make("18:15") }),
  update: {
    CommittedPickupTime: ($, { time }) => $.evolve({ time })
  },
  view: (h, model) => {
    const error = errorOf(model.time)
    return Field(h, {
      props: { invalid: error !== null, described: true },
      view: (field) =>
        TimeField(h, {
          props: { value: model.time, locale: "en-US", name: "pickup", required: true, disabled: field.disabled },
          onEmit: {
            Committed: ({ time }) => TimeFieldLabelledMessage.CommittedPickupTime({ time })
          },
          view: (timeField) =>
            field.root(h.div.class("flex flex-col items-start gap-1.5")).children(
              field.label(h.label.class("text-[13px] font-medium")).children("Pickup time"),
              TimeFieldInput(h, timeField, { element: field.control(h.input) }),
              field.description(h.p.class("m-0 text-xs text-muted-foreground")).children(
                "Collect your order at the front desk."
              ),
              field.error(h.div.class("text-xs text-destructive"))?.children(error ?? "")
            )
        })
    })
  }
})
