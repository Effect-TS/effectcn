import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Calendar } from "effect/ui/kit"
import { DateTime, Schema } from "effect"
import { CalendarGrid, CalendarHeading, CalendarNext, CalendarPrevious, CalendarRoot } from "#ui/calendar"

const CalendarTwoMonthsMessage = UiSchema.TaggedEnum({
  PickedCalendarDate: { date: Schema.DateTimeUtc },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" })

export const CalendarTwoMonths = Html.component({
  name: "CalendarTwoMonths",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc
  }),
  message: CalendarTwoMonthsMessage
}).make({
  init: () => ({ date: DateTime.add(today, { days: 9 }), month: today }),
  update: {
    PickedCalendarDate: ($, { date }) => $.evolve({ date }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      Calendar(h, {
        props: { value: model.date, month: model.month, months: 2, today, locale: "en-US" },
        onEmit: {
          Picked: ({ date }) => CalendarTwoMonthsMessage.PickedCalendarDate({ date }),
          RequestedMonth: ({ month }) => CalendarTwoMonthsMessage.RequestedCalendarMonth({ month })
        },
        view: (calendar) =>
          CalendarRoot(h, calendar).children(
            h.div.class("flex flex-col gap-4 sm:flex-row sm:gap-6").children(
              calendar.months.map((month, index) =>
                h.div.class("flex flex-col gap-2.5").children(
                  h.div.class("flex min-h-7 items-center gap-1").children(
                    index === 0 ? CalendarPrevious(h, calendar) : h.span.class("size-7 max-sm:hidden"),
                    CalendarHeading(h, calendar, { month }),
                    index === calendar.months.length - 1 ? CalendarNext(h, calendar) : h.span.class("size-7 max-sm:hidden")
                  ),
                  CalendarGrid(h, calendar, { month, class: "[&_[data-outside-month]]:invisible" })
                )
              )
            )
          )
      }),
      h.p.class("m-0 text-[13px] tabular-nums").children(
        model.date === null ? "No date picked" : DateTime.formatIntl(model.date, longDate)
      )
    )
})
