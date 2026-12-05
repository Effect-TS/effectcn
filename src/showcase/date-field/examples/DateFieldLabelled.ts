import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DateTime, Schema } from "effect"
import { DateField } from "#ui/date-field"
import { Field } from "#ui/field"

const DateFieldLabelledMessage = UiSchema.TaggedEnum({
  CommittedDateField: { date: Schema.NullOr(Schema.DateTimeUtc) }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

const errorOf = (date: DateTime.Utc | null): string | null =>
  date === null
    ? "Enter a due date."
    : DateTime.isLessThan(date, today)
    ? "The due date can't be in the past."
    : null

export const DateFieldLabelled = Html.component({
  name: "DateFieldLabelled",
  model: Schema.Struct({ date: Schema.NullOr(Schema.DateTimeUtc) }),
  message: DateFieldLabelledMessage
}).make({
  init: () => ({ date: DateTime.makeUnsafe("2026-11-20T00:00:00Z") }),
  update: {
    CommittedDateField: ($, { date }) => $.evolve({ date })
  },
  view: (h, model) => {
    const error = errorOf(model.date)
    return Field(h, {
      props: { invalid: error !== null, described: true },
      view: (field) =>
        DateField(h, {
          props: { value: model.date, locale: "en-US", name: "due", required: true, disabled: field.disabled },
          onEmit: {
            Committed: ({ date }) => DateFieldLabelledMessage.CommittedDateField({ date })
          },
          view: (dateField) =>
            field.root(h.div.class("w-auto items-start")).children(
              field.label(h.label).children("Due date"),
              dateField.input(field.control(h.input.class("w-56"))),
              field.description(h.p).children("Invoices are due at the end of this day."),
              field.error(h.div)?.children(error ?? "")
            )
        })
    })
  }
})
