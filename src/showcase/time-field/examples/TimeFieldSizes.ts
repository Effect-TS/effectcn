import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { TimeField, TimeOfDay } from "effect/ui/kit"
import { Schema } from "effect"
import { TimeFieldInput } from "#ui/time-field"

const TimeFieldSizesMessage = UiSchema.TaggedEnum({
  CommittedTimeField: { time: Schema.NullOr(TimeOfDay) }
})

const sizes = ["sm", "default", "lg"] as const

export const TimeFieldSizes = Html.component({
  name: "TimeFieldSizes",
  model: Schema.Struct({ time: Schema.NullOr(TimeOfDay) }),
  message: TimeFieldSizesMessage
}).make({
  init: () => ({ time: TimeOfDay.make("08:15") }),
  update: {
    CommittedTimeField: ($, { time }) => $.evolve({ time })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center justify-center gap-3").children(
      ...sizes.map((size) =>
        TimeField(h, {
          key: size,
          props: { value: model.time, locale: "en-US" },
          onEmit: {
            Committed: ({ time }) => TimeFieldSizesMessage.CommittedTimeField({ time })
          },
          view: (timeField) => TimeFieldInput(h, timeField, { size }).attr("aria-label", `Time, ${size}`)
        })
      )
    )
})
