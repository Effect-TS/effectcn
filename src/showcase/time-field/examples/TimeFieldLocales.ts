import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { TimeField, TimeOfDay } from "effect/ui/kit"
import { Schema } from "effect"
import { TimeFieldInput } from "#ui/time-field"

const TimeFieldLocalesMessage = UiSchema.TaggedEnum({
  CommittedTimeField: { time: Schema.NullOr(TimeOfDay) }
})

const locales = [
  { locale: "en-US", label: "English (US)" },
  { locale: "en-GB", label: "English (UK)" },
  { locale: "de-DE", label: "German" },
  { locale: "ko-KR", label: "Korean" }
]

export const TimeFieldLocales = Html.component({
  name: "TimeFieldLocales",
  model: Schema.Struct({ time: Schema.NullOr(TimeOfDay) }),
  message: TimeFieldLocalesMessage
}).make({
  init: () => ({ time: TimeOfDay.make("07:05") }),
  update: {
    CommittedTimeField: ($, { time }) => $.evolve({ time })
  },
  view: (h, model) =>
    h.div.class("grid grid-cols-2 gap-x-4 gap-y-5").children(
      ...locales.map(({ label, locale }) =>
        TimeField(h, {
          key: locale,
          props: { value: model.time, locale },
          onEmit: {
            Committed: ({ time }) => TimeFieldLocalesMessage.CommittedTimeField({ time })
          },
          view: (timeField) =>
            h.label.class("flex flex-col items-start gap-1.5").children(
              h.span.class("text-[13px] font-medium").children(label),
              TimeFieldInput(h, timeField, { class: "w-36" }),
              h.span.class("font-mono text-xs text-muted-foreground").children(timeField.pattern)
            )
        })
      )
    )
})
