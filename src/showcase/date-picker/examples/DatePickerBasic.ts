import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DateTime, Schema } from "effect"
import { DatePicker, DatePickerCalendar } from "#ui/date-picker"

const DatePickerBasicMessage = UiSchema.TaggedEnum({
  PickedDatePickerDate: { date: Schema.NullOr(Schema.DateTimeUtc) },
  RequestedOpenDatePicker: {},
  RequestedCloseDatePicker: {},
  RequestedDatePickerMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

export const DatePickerBasic = Html.component({
  name: "DatePickerBasic",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc,
    open: Schema.Boolean
  }),
  message: DatePickerBasicMessage
}).make({
  init: () => ({ date: today, month: today, open: false }),
  update: {
    PickedDatePickerDate: ($, { date }) => $.evolve({ date }),
    RequestedOpenDatePicker: ($) => $.evolve({ open: true }),
    RequestedCloseDatePicker: ($) => $.evolve({ open: false }),
    RequestedDatePickerMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    DatePicker(h, {
      props: { value: model.date, open: model.open, month: model.month, today, locale: "en-US", sideOffset: 6 },
      onEmit: {
        Picked: ({ date }) => DatePickerBasicMessage.PickedDatePickerDate({ date }),
        RequestedOpen: () => DatePickerBasicMessage.RequestedOpenDatePicker(),
        RequestedClose: () => DatePickerBasicMessage.RequestedCloseDatePicker(),
        RequestedMonth: ({ month }) => DatePickerBasicMessage.RequestedDatePickerMonth({ month })
      },
      view: (datePicker) =>
        datePicker.control(h.div).children(
          datePicker.input(h.input).attr("aria-label", "Date"),
          datePicker.trigger(h.button),
          datePicker.positioner(h.div).children(
            datePicker.popup(h.div).attr("aria-label", "Choose date").children(DatePickerCalendar(h, datePicker))
          )
        )
    })
})
