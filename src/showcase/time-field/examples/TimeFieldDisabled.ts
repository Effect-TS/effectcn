import { Html } from "effect/ui/html"
import { TimeField, TimeOfDay } from "effect/ui/kit"
import { Schema } from "effect"
import { TimeFieldInput } from "#ui/time-field"

const checkIn = TimeOfDay.make("15:00")

export const TimeFieldDisabled = Html.component({
  name: "TimeFieldDisabled",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-wrap justify-center gap-4").children(
      TimeField(h, {
        key: "disabled",
        props: { value: checkIn, locale: "en-US", disabled: true },
        view: (timeField) =>
          h.label.class("flex flex-col items-start gap-1.5").children(
            h.span.class("text-[13px] font-medium text-muted-foreground").children("Disabled"),
            TimeFieldInput(h, timeField)
          )
      }),
      TimeField(h, {
        key: "read-only",
        props: { value: checkIn, locale: "en-US", readOnly: true },
        view: (timeField) =>
          h.label.class("flex flex-col items-start gap-1.5").children(
            h.span.class("text-[13px] font-medium").children("Read-only"),
            TimeFieldInput(h, timeField)
          )
      })
    )
})
