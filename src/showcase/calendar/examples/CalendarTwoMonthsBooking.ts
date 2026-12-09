import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Calendar } from "effect/ui/kit"
import { DateTime, Schema } from "effect"
import { Button } from "#ui/button"
import { CalendarGrid, CalendarHeading, CalendarNext, CalendarPrevious, CalendarRoot } from "#ui/calendar"

const CalendarTwoMonthsBookingMessage = UiSchema.TaggedEnum({
  PickedCalendarDate: { date: Schema.DateTimeUtc },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc },
  PressedClear: {}
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

const fullyBooked = ["2026-12-04", "2026-12-05", "2026-12-18", "2026-12-19", "2026-12-24", "2026-12-25", "2027-01-08"]

const isBooked = (date: DateTime.Utc) => fullyBooked.includes(DateTime.formatIsoDateUtc(date))

const shortDate = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" })

export const CalendarTwoMonthsBooking = Html.component({
  name: "CalendarTwoMonthsBooking",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc
  }),
  message: CalendarTwoMonthsBookingMessage
}).make({
  init: () => ({ date: null, month: DateTime.makeUnsafe("2026-12-01T00:00:00Z") }),
  update: {
    PickedCalendarDate: ($, { date }) => $.evolve({ date }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month }),
    PressedClear: ($) => $.evolve({ date: null })
  },
  view: (h, model) =>
    h.div.class("flex w-fit flex-col overflow-hidden rounded-lg border bg-card shadow-sm").children(
      h.div.class("border-b px-4 py-3").children(
        h.h4.class("m-0 text-sm font-medium").children("Pick a tasting date"),
        h.p.class("m-0 text-[13px] text-muted-foreground").children("Struck-through days are fully booked.")
      ),
      Calendar(h, {
        props: { value: model.date, month: model.month, months: 2, today, min: today, locale: "en-US" },
        onEmit: {
          Picked: ({ date }) => CalendarTwoMonthsBookingMessage.PickedCalendarDate({ date }),
          RequestedMonth: ({ month }) => CalendarTwoMonthsBookingMessage.RequestedCalendarMonth({ month })
        },
        view: (calendar) =>
          CalendarRoot(h, calendar, { variant: "ghost", class: "p-4" }).children(
            h.div.class("flex flex-col gap-4 sm:flex-row sm:gap-6").children(
              calendar.months.map((month, index) =>
                h.div.class("flex flex-col gap-2.5").children(
                  h.div.class("flex min-h-7 items-center gap-1").children(
                    index === 0 ? CalendarPrevious(h, calendar) : h.span.class("size-7 max-sm:hidden"),
                    CalendarHeading(h, calendar, { month }),
                    index === calendar.months.length - 1 ? CalendarNext(h, calendar) : h.span.class("size-7 max-sm:hidden")
                  ),
                  CalendarGrid(h, calendar, { month, unavailable: isBooked, class: "[&_[data-outside-month]]:invisible" })
                )
              )
            )
          )
      }),
      h.div.class("flex items-center justify-between gap-3 border-t px-4 py-3").children(
        h.span.class("text-[13px] tabular-nums").children(
          model.date === null ? h.span.class("text-muted-foreground").children("No date yet") : DateTime.formatIntl(model.date, shortDate)
        ),
        h.div.class("flex gap-2").children(
          Button(h, {
            variant: "ghost",
            size: "sm",
            props: { disabled: model.date === null },
            onPress: CalendarTwoMonthsBookingMessage.PressedClear()
          }).children("Clear"),
          Button(h, { size: "sm", props: { disabled: model.date === null } }).children("Book")
        )
      )
    )
})
